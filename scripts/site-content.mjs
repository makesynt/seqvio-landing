import { readFile } from "node:fs/promises";
import { escape } from "./site-layout.mjs";

export async function loadArticle(directory, record, lang) {
  const file = new URL(`${record.slug}.${lang}.md`, directory);
  const source = (await readFile(file, "utf8")).replaceAll("\r\n", "\n").trim();
  const match = /^# ([^\n]+)\n\n([^\n]+)\n\n([\s\S]+)$/.exec(source);
  if (!match) throw Error(`Expected a title, one-line description, and body in ${file.pathname}`);
  return { ...record, title: match[1], description: match[2], markdown: match[3] };
}

const inlinePattern = /(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\((?:https:\/\/|@)[^\s)]+\))/g;

function inline(markdown, url) {
  return markdown.split(inlinePattern).map((part, index) => {
    if (index % 2 === 0) return escape(part);
    if (part.startsWith("`")) return `<code>${escape(part.slice(1, -1))}</code>`;
    if (part.startsWith("**")) return `<strong>${escape(part.slice(2, -2))}</strong>`;
    const separator = part.lastIndexOf("](");
    const label = part.slice(1, separator);
    const target = part.slice(separator + 2, -1);
    const href = target.startsWith("@") ? url(target.slice(1)) : target;
    const download = target.startsWith("@assets/examples/") ? " download" : "";
    return `<a href="${escape(href)}"${download}>${escape(label)}</a>`;
  }).join("");
}

function renderTable(block, url, headingId) {
  const splitCells = (line) => line.trim().slice(1, -1).split("|").map((cell) => cell.trim());
  const [headers, divider, ...rows] = block.split("\n").map(splitCells);
  if (!headingId || !rows.length || divider.length !== headers.length || rows.some((row) => row.length !== headers.length)) {
    throw Error("A comparison table needs a section heading and the same number of cells in each row.");
  }
  const head = headers.map((cell) => `<th scope="col">${inline(cell, url)}</th>`).join("");
  const body = rows.map(([label, ...cells]) =>
    `<tr><th scope="row">${inline(label, url)}</th>${cells.map((cell) => `<td>${inline(cell, url)}</td>`).join("")}</tr>`
  ).join("\n");
  return `<div class="comparison-table"><table aria-labelledby="${headingId}"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

export function renderArticle(markdown, url) {
  const paragraphs = markdown.split(/\n{2,}/);
  const output = [];
  const headings = [];
  const listPattern = /^(?:- |\d+\. )/;

  for (const block of paragraphs) {
    if (block.startsWith("```") && block.endsWith("```")) {
      const code = block.split("\n").slice(1, -1).join("\n");
      output.push(`<pre><code>${escape(code)}</code></pre>`);
    } else if (block.startsWith("## ")) {
      const label = block.slice(3);
      const id = `section-${headings.length + 1}`;
      headings.push({ label, id });
      output.push(`<h2 id="${id}">${inline(label, url)}</h2>`);
    } else if (block.startsWith("### ")) {
      output.push(`<h3>${inline(block.slice(4), url)}</h3>`);
    } else if (block.startsWith("> ")) {
      const quote = block.split("\n").map((line) => line.replace(/^> ?/, "")).join(" ");
      output.push(`<blockquote><p>${inline(quote, url)}</p></blockquote>`);
    } else if (block.startsWith("|") && /^\|(?:[ \t]*-{3,}[ \t]*\|)+$/.test(block.split("\n")[1] ?? "")) {
      output.push(renderTable(block, url, headings.at(-1)?.id));
    } else if (listPattern.test(block)) {
      const tag = block.startsWith("- ") ? "ul" : "ol";
      const items = block.split("\n").map((line) => `<li>${inline(line.replace(listPattern, ""), url)}</li>`);
      output.push(`<${tag}>${items.join("")}</${tag}>`);
    } else {
      output.push(`<p>${inline(block.replaceAll("\n", " "), url)}</p>`);
    }
  }
  return { html: output.join("\n      "), headings };
}
