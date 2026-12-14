import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { guides, posts } from "../scripts/content-index.mjs";
import { escape, github, origin, releaseAsset } from "../scripts/site-layout.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = (name) => readFileSync(path.join(root, name), "utf8");
const base = new URL(origin);
const expected = ["", "docs/", "blog/",
  ...guides.map((slug) => `docs/${slug}/`),
  ...posts.map(({ slug }) => `blog/${slug}/`),
];

const comparisons = posts.filter((post) => post.category === "comparisons");
assert.ok(comparisons.length >= 10 && comparisons.length > posts.length - comparisons.length);
assert.ok(posts.filter((post) => post.featured).every((post) => post.category === "comparisons"));
const sitemap = read("sitemap.xml");
const sitemapEntries = new Map([...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>([\s\S]*?)<\/url>/g)]
  .map(([, url, alternates]) => [url, alternates]));
assert.equal(sitemapEntries.size, expected.length * 2);
const titles = new Set();
const descriptions = new Set();

for (const lang of ["en", "zh"]) {
  const prefix = lang === "en" ? "" : "zh/";
  const iso = lang === "en" ? "en" : "zh-CN";
  for (const route of expected) {
    const pageUrl = origin + prefix + route;
    const html = read(`${prefix}${route}index.html`);
    const sitemapPage = sitemapEntries.get(pageUrl);
    assert.ok(sitemapPage, pageUrl);
    assert.match(html, new RegExp(`<html lang="${iso}">`));
    assert.ok(html.includes(`rel="canonical" href="${pageUrl}"`));
    for (const [hreflang, alternate] of [["zh-CN", origin + "zh/" + route], ["en", origin + route], ["x-default", origin + route]]) {
      const link = `rel="alternate" hreflang="${hreflang}" href="${alternate}"`;
      assert.ok(html.includes(link), pageUrl);
      assert.ok(sitemapPage.includes(link), pageUrl);
    }
    const languageHref = html.match(/class="language-toggle" href="([^"]+)"/)?.[1];
    assert.ok(languageHref, pageUrl);
    assert.equal(new URL(languageHref, pageUrl).href, origin + (lang === "en" ? "zh/" : "") + route);
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1, pageUrl);
    assert.ok(html.includes('href="#main"') && html.includes('id="main"'));
    assert.ok(html.includes('property="og:title"') && html.includes('name="twitter:card"'));
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    const description = html.match(/<meta name="description" content="([^"]+)">/)?.[1];
    assert.ok(title && description && !titles.has(title) && !descriptions.has(description), pageUrl);
    titles.add(title);
    descriptions.add(description);

    if (comparisons.some((post) => route === `blog/${post.slug}/`)) {
      assert.ok(html.includes('class="comparison-table"') && html.includes('class="comparison-note"'), pageUrl);
    }

    if (/^blog\/.+\/$/.test(route)) {
      const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)?.[1]);
      assert.equal(schema["@type"], "BlogPosting");
      assert.equal(schema.inLanguage, iso);
      assert.equal(schema.mainEntityOfPage, pageUrl);
      assert.equal(description, escape(schema.description), pageUrl);
      assert.ok(html.includes(`<h1 class="inner-title">${escape(schema.headline)}</h1>`), pageUrl);
      const articleText = html.split('<div class="prose">')[1]?.split("\n    </div>")[0].replace(/<[^>]+>/g, "") || "";
      assert.ok(lang === "en" ? articleText.trim().split(/\s+/).length >= 280 : articleText.replace(/\s/g, "").length >= 480, pageUrl);
    }

    for (const [, reference] of html.matchAll(/(?:href|src|data-video)="([^"]+)"/g)) {
      const target = new URL(reference, pageUrl);
      if (target.origin !== base.origin) continue;
      assert.ok(target.pathname.startsWith(base.pathname), `${reference} leaves the GitHub Pages site path`);
      const relative = decodeURIComponent(target.pathname.slice(base.pathname.length));
      const file = relative.endsWith("/") || !relative ? relative + "index.html" : relative;
      assert.ok(existsSync(path.join(root, file)), `${prefix}${route} → ${reference}`);
      if (target.hash && file.endsWith(".html")) {
        assert.ok(read(file).includes(`id="${decodeURIComponent(target.hash.slice(1))}"`), `${reference} in ${file}`);
      }
    }
  }

  const home = read(prefix + "index.html");
  for (const href of [
    releaseAsset + "Seqvio-Studio-0.1.4-win-x64-Setup.exe",
    releaseAsset + "Seqvio-Studio-0.1.4-mac-arm64.dmg",
    releaseAsset + "Seqvio-Studio-0.1.4-mac-x64.dmg",
    "https://youtu.be/PKEJ8uIZQto", github + "/blob/main/docs/SHOWCASE-CREDITS.md", "seqvio-legacy.html",
  ]) {
    assert.ok(home.includes(href), href);
  }
  if (lang === "zh") {
    assert.ok(home.includes("assets/studio-home-zh.webp"));
    assert.ok(home.includes("assets/studio-review-zh.webp"));
    assert.ok(home.includes("assets/studio-workbench.webp"));
  } else {
    assert.ok(home.includes("assets/studio-home-en.webp"));
    assert.ok(home.includes("assets/studio-review-en.webp"));
    assert.ok(home.includes("assets/studio-workbench-en.webp"));
  }
  assert.equal((home.match(/class="showcase-tab"/g) || []).length, 3);
  assert.equal((home.match(/class="sample-card"/g) || []).length, 9);
  assert.equal((home.match(/class="sample-preview" muted loop playsinline preload="none"/g) || []).length, 9);
  assert.ok(home.includes('class="style-dialog"') && home.includes('class="dialog-video" controls'));
  assert.ok(home.includes('data-goatcounter="https://makeseq.goatcounter.com/count"'));
  assert.ok((home.match(/data-track=/g) || []).length >= 7);
  assert.ok(!/href="[^"]*(?:pricing|contact-sales)/i.test(home));
}

for (const route of expected) {
  const oldUrl = origin + "en/" + route;
  const redirect = read(`en/${route}index.html`);
  assert.ok(!sitemapEntries.has(oldUrl), oldUrl);
  assert.ok(redirect.includes(`rel="canonical" href="${origin + route}"`), oldUrl);
  const refreshTarget = redirect.match(/http-equiv="refresh" content="0; url=([^"]+)"/)?.[1];
  assert.ok(refreshTarget, oldUrl);
  assert.equal(new URL(refreshTarget, oldUrl).href, origin + route);
  assert.ok(redirect.includes(`<a href="${refreshTarget}">Continue to the English page</a>`), oldUrl);
}

const css = read("styles.css");
assert.ok(css.includes("assets/seqvio-hero-art-v2.webp") && existsSync(path.join(root, "assets/seqvio-hero-art-v2.webp")));
assert.ok(css.includes("@font-face") && css.includes("@media") && css.includes("prefers-reduced-motion"));
assert.ok(!css.includes("fonts.googleapis.com"));
const analytics = read("analytics.js");
assert.ok(analytics.includes("navigator.sendBeacon") && analytics.includes("seqvio_click_counts_v1"));
console.log(`Landing checks passed for ${expected.length * 2} localized pages, ${expected.length} redirects, and ${posts.length} bilingual posts.`);
