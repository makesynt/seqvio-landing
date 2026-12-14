# Seqvio Studio website

The static, bilingual product site for Seqvio Studio. English is the default at the site root. Simplified Chinese pages live under `zh/`. The language switch opens the same page in the other language. Former `en/` routes redirect to the corresponding English pages at the root. Both versions have the product homepage, seven user guides, eleven tool comparisons, and ten production tutorials. The checked-in HTML can be deployed as-is to GitHub Pages.

## Preview and test

Serve the repository over HTTP so directory URLs resolve to `index.html`.

    npx serve .
    node scripts/build-site.mjs --check
    node --test tests/*.test.mjs

Hover over a showreel card for a muted preview, or select it to open the full sample with playback controls. Previews load on demand and respect reduced-motion and data-saving preferences. Language links go directly to the equivalent page.

## Edit the site

- Update homepage copy in `scripts/home-copy.mjs` and shared layouts in `scripts/site-*.mjs`.
- Edit guides and articles in `scripts/content/docs/` and `scripts/content/blog/`. Each page has a matching `.zh.md` and `.en.md` file. Start with a single H1 and a one-line description, then add the body. The generator supports headings, paragraphs, flat lists, simple pipe tables, quotes, code blocks, inline code, bold text, and links. Put each table below the heading that describes it. A link destination beginning with `@` points to the equivalent route in the current language.
- Register new pages and blog related links in `scripts/content-index.mjs`. Run `node scripts/build-site.mjs` and include the generated HTML and sitemap in the same change.
- Update the download links and installation guide together when publishing a new desktop release. The default site origin for canonical URLs, hreflang and the sitemap is set in `scripts/site-layout.mjs`.

## Assets

- assets/brand/seqvio-studio-mark.svg is the Studio application mark.
- assets/seqvio-hero-art-v2.png is the original hero artwork generated with the built-in ImageGen tool. The homepage renders its smaller WebP derivative.
- assets/studio-home-{zh,en}.webp, assets/studio-review-{zh,en}.webp, and assets/studio-workbench{,-en}.webp are localized dark-mode captures of Seqvio Studio v0.2.
- assets/cinema-atmosphere.webp is the custom 35mm dark optical light backdrop used on the homepage.
- assets/studio-styles/ contains all nine built-in Studio style posters and narrated loop clips synced from `seqvio-studio`.
- The previous Seqvio renderer landing page and stylesheet remain as seqvio-legacy.html and legacy-styles.css. Original Product Hunt image assets and launch-kit files are retained.

### Hero artwork prompt

Use case: stylized-concept. Asset type: an original refined landing-page hero artwork for a creative video studio. Create a single sculptural, flowing translucent ribbon, folded like one continuous sheet of frosted glass and silk, suggesting motion and imagination without forming a literal icon. Quiet contemporary art-gallery photography with extraordinary craftsmanship and subtle material detail. An airy warm ivory background, soft natural sidelight, gentle shadow, muted blush apricot, misty lavender and a small hint of cool blue in the translucent material. Wide landscape composition; the artwork sits mainly in the right half, with generous calm empty space on the left for page typography. Elegant, restrained, poetic, no visual clutter. No text, logos, UI, frames, gradients with banding, sparkles, particles or watermark.

## Click analytics

Page views and aggregate conversion events use the existing makeseq GoatCounter configuration. Tagged interactions are also retained locally under seqvio_click_counts_v1; the optional seqvio-analytics-endpoint meta value can mirror events to another HTTPS JSON endpoint.
