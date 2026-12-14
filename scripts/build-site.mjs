import { mkdir, readFile, writeFile } from "node:fs/promises";
import { categories, guides, posts, sectionCopy } from "./content-index.mjs";
import { loadArticle, renderArticle } from "./site-content.mjs";
import { home } from "./site-home.mjs";
import { action, breadcrumbs, defaultLanguage, englishRedirect, escape, languages, layout, localizedPaths, oldEnglishPath, origin, pageContext } from "./site-layout.mjs";

const root = new URL("../", import.meta.url);
const check = process.argv.includes("--check");
const outputs = new Map();
const pages = [];

function emit(path, html) {
  outputs.set(path, html.replace(/^[ \t]+$/gm, ""));
}

function emitPage(context, html) {
  emit(context.path + "index.html", html);
  pages.push(context);
}

const formatDate = (date, lang) => new Intl.DateTimeFormat(languages[lang], {
  dateStyle: "long", timeZone: "UTC",
}).format(new Date(date));

function meta(context, post) {
  const { published } = post;
  return `<span class="post-meta"><span>${categories[post.category][context.lang]}</span><time datetime="${published}">${formatDate(published, context.lang)}</time></span>`;
}

function postCard(context, post) {
  return `<li><a class="post-card" href="${context.url(post.route)}">
          ${post.category === "comparisons" ? "" : `<img src="${context.root + post.image}" width="960" height="540" alt="" loading="lazy" decoding="async">`}
          <div>${meta(context, post)}<h3>${escape(post.title)}</h3><p>${escape(post.description)}</p><span class="post-arrow" aria-hidden="true">→</span></div>
        </a></li>`;
}

function guideNav(context, articles) {
  return `<nav class="doc-nav" aria-label="${context.t.guideNav}"><ul>${articles.map((guide) => {
    const current = context.route === guide.route ? ' aria-current="page"' : "";
    return `<li><a href="${context.url(guide.route)}"${current}>${escape(guide.title)}</a></li>`;
  }).join("")}</ul></nav>`;
}

function docIndex(context, articles) {
  const { docsTitle: title, docsDescription: description } = sectionCopy[context.lang];
  const body = `<main id="main" class="wrap inner-page">
    ${breadcrumbs(context, [[context.t.docs]])}
    <div class="doc-layout">
      ${guideNav(context, articles)}
      <section class="doc-index">
        <header class="page-hero"><h1 class="inner-title">${title}</h1><p class="page-lead">${description}</p></header>
        <ul class="guide-list">${articles.map((guide) => `<li><a href="${context.url(guide.route)}">
          <h2>${escape(guide.title)}</h2><p>${escape(guide.description)}</p><span class="post-arrow" aria-hidden="true">→</span>
        </a></li>`).join("\n        ")}</ul>
      </section>
    </div>
  </main>`;
  return layout(context, { title, description, body });
}

function blogIndex(context, articles) {
  const { blogTitle: title, blogDescription: description, categoryNav } = sectionCopy[context.lang];
  const groups = Object.entries(categories).map(([key, label]) => [key, label[context.lang]]);
  const body = `<main id="main" class="wrap inner-page blog-index">
    ${breadcrumbs(context, [[context.t.blog]])}
    <header class="page-hero"><h1 class="inner-title">${title}</h1><p class="page-lead">${description}</p></header>
    <nav class="category-links" aria-label="${categoryNav}">${groups.map(([key, label]) =>
      `<a href="#${key}">${label}</a>`).join("")}</nav>
    ${groups.map(([key, label]) => `<section class="category-section" aria-labelledby="${key}">
      <h2 id="${key}">${label}</h2>
      <ul class="post-grid">${articles.filter((post) => post.category === key).map((post) => postCard(context, post)).join("\n        ")}</ul>
    </section>`).join("\n    ")}
  </main>`;
  return layout(context, { title, description, body });
}

function articleBody(context, article) {
  const { html, headings } = renderArticle(article.markdown, context.url);
  if (!headings.length) throw Error(`No sections in ${article.route} (${context.lang})`);
  return `<nav class="toc" aria-labelledby="toc-title">
      <h2 id="toc-title">${context.t.contents}</h2>
      <ul>${headings.map(({ label, id }) => `<li><a href="#${id}">${escape(label)}</a></li>`).join("")}</ul>
    </nav>
    <div class="prose">
      ${html}
    </div>`;
}

function guidePage(context, article, articles, next) {
  const { title, description } = article;
  const body = `<main id="main" class="wrap inner-page">
    ${breadcrumbs(context, [[context.t.docs, context.url("docs/")], [title]])}
    <div class="doc-layout">
      ${guideNav(context, articles)}
      <article>
        <header><h1 class="inner-title">${escape(title)}</h1><p class="page-lead">${escape(description)}</p></header>
        ${articleBody(context, article)}
        ${next ? `<nav class="related" aria-label="${context.t.next}">${action(next.title, context.url(next.route), { style: "button-outline" })}</nav>` : ""}
      </article>
    </div>
  </main>`;
  return layout(context, { title, description, body });
}

function postPage(context, article, byRoute) {
  const { title, description, image, related, published } = article;
  const isComparison = article.category === "comparisons";
  const body = `<main id="main" class="wrap inner-page">
    ${breadcrumbs(context, [[context.t.blog, context.url("blog/")], [title]])}
    <article class="article-wrap">
      <header>${meta(context, article)}<h1 class="inner-title">${escape(title)}</h1><p class="page-lead">${escape(description)}</p></header>
      ${isComparison ? `<p class="comparison-note">${sectionCopy[context.lang].comparisonNote}</p>` : ""}
      ${isComparison ? "" : `<img class="article-cover" src="${context.root + image}" width="960" height="540" alt="">`}
      ${articleBody(context, article)}
      <aside class="related prose" aria-labelledby="related-title">
        <h2 id="related-title">${context.t.related}</h2>
        <ul>${related.map((route) => `<li><a href="${context.url(route)}">${escape(byRoute.get(route).title)}</a></li>`).join("")}</ul>
      </aside>
    </article>
  </main>`;
  const publisher = { "@type": "Organization", name: "Seqvio Studio", url: origin };
  return layout(context, {
    title, description, body, date: published, image,
    schema: {
      "@type": "BlogPosting", headline: title, description, image: origin + image,
      datePublished: published, inLanguage: languages[context.lang],
      mainEntityOfPage: context.canonical, author: publisher, publisher,
    },
  });
}

for (const lang of Object.keys(languages)) {
  const docs = await Promise.all(guides.map((slug) => loadArticle(
    new URL("./content/docs/", import.meta.url), { slug, route: `docs/${slug}/` }, lang,
  )));
  const blog = await Promise.all(posts.map((post) => loadArticle(
    new URL("./content/blog/", import.meta.url), { ...post, route: `blog/${post.slug}/` }, lang,
  )));
  const byRoute = new Map([...docs, ...blog].map((article) => [article.route, article]));
  const context = pageContext(lang, "");
  const cards = blog.filter((post) => post.featured).map((post) => postCard(context, post)).join("\n");

  const docsContext = pageContext(lang, "docs/");
  const blogContext = pageContext(lang, "blog/");
  emitPage(context, home(context, cards));
  emitPage(docsContext, docIndex(docsContext, docs));
  emitPage(blogContext, blogIndex(blogContext, blog));

  docs.forEach((guide, index) => {
    const guideContext = pageContext(lang, guide.route);
    emitPage(guideContext, guidePage(guideContext, guide, docs, docs[index + 1]));
  });
  blog.forEach((post) => {
    const postContext = pageContext(lang, post.route);
    emitPage(postContext, postPage(postContext, post, byRoute));
  });
}

const urls = pages.map(({ canonical, route }) => `  <url>
    <loc>${canonical}</loc>
${localizedPaths(route).map(([hreflang, alternate]) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${origin + alternate}"/>`).join("\n")}
  </url>`);
emit("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`);

const redirects = pages.filter(({ lang }) => lang === defaultLanguage);
for (const context of redirects) {
  emit(oldEnglishPath(context.route) + "index.html", englishRedirect(context));
}

for (const [path, html] of outputs) {
  const destination = new URL(path, root);
  if (check) {
    const current = await readFile(destination, "utf8").catch((error) => {
      if (error.code !== "ENOENT") throw error;
      return "";
    });
    if (current.replaceAll("\r\n", "\n") !== html) {
      console.error(`Missing or stale output: ${path}`);
      process.exitCode = 1;
    }
  } else {
    await mkdir(new URL(".", destination), { recursive: true });
    await writeFile(destination, html, "utf8");
  }
}
if (!process.exitCode) console.log(`${check ? "Verified" : "Built"} ${pages.length} localized pages, ${redirects.length} redirects, and sitemap.xml.`);
