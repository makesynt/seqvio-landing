import { action, escape, film, github, layout, release, releaseAsset } from "./site-layout.mjs";
import { homeCopy } from "./home-copy.mjs";

const credits = `${github}/blob/main/docs/SHOWCASE-CREDITS.md`;
const samples = [
  ["tech", "tech"],
  ["whiteboard", "whiteboard"],
  ["blackboard", "blackboard"],
  ["data-narrative", "data_narrative"],
  ["mental-model", "mental_model"],
  ["kurzgesagt-flat", "flat"],
  ["memphis", "memphis"],
  ["motion-stickman", "stickman"],
  ["vox", "vox"],
];
const installers = [
  ["Windows", "x64 · EXE", "win-x64-Setup.exe", "windows_x64", "win"],
  ["macOS", "Apple Silicon · DMG", "mac-arm64.dmg", "mac_arm64", "mac-arm"],
  ["macOS", "Intel · DMG", "mac-x64.dmg", "mac_x64", "mac-intel"],
];

function osIcon(osKey) {
  if (osKey === "win") {
    return `<svg class="os-icon" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="3" y="3" width="8.5" height="8.5" rx="1.2"/>
      <rect x="12.5" y="3" width="8.5" height="8.5" rx="1.2"/>
      <rect x="3" y="12.5" width="8.5" height="8.5" rx="1.2"/>
      <rect x="12.5" y="12.5" width="8.5" height="8.5" rx="1.2"/>
    </svg>`;
  }
  return `<svg class="os-icon" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16.7 12.6c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3.1-1.7-1.3-.1-2.5.8-3.2.8-.7 0-1.7-.8-2.8-.8-1.4 0-2.8.8-3.5 2.1-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.2 2.7 2.1 1.1 0 1.5-.7 2.8-.7 1.3 0 1.7.7 2.8.7 1.2 0 1.9-1 2.6-2.1.8-1.2 1.2-2.4 1.2-2.4-.1 0-2.4-.9-2.4-3.4zM14.6 6.2c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.6.6-1 1.6-.9 2.6 1 .1 2-.5 2.5-1.2z"/>
  </svg>`;
}

function agentMark(index) {
  if (index === 0) {
    return `<svg class="agent-mark" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5"/>
      <path d="M9.5 9.2 L14.5 12 L9.5 14.8 Z" fill="currentColor" stroke="none"/>
    </svg>`;
  }
  if (index === 1) {
    return `<svg class="agent-mark" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="4"/>
      <rect x="9" y="9" width="6" height="6" rx="1.2" fill="currentColor" stroke="none"/>
    </svg>`;
  }
  return `<svg class="agent-mark" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
    <path d="M12 3.5 C12.8 8.8 15.2 11.2 20.5 12 C15.2 12.8 12.8 15.2 12 20.5 C11.2 15.2 8.8 12.8 3.5 12 C8.8 11.2 11.2 8.8 12 3.5 Z" fill="currentColor" stroke="none"/>
  </svg>`;
}

function showcase({ root }, h) {
  return `<div class="hero-showcase" data-showcase>
    <div class="showcase-tabs-wrap">
      <div class="showcase-tabs" role="tablist" aria-label="${escape(h.showcaseLabel)}">
        ${h.showcaseTabs.map((item, idx) => `<button class="showcase-tab" type="button" role="tab" id="tab-${item.id}" aria-selected="${idx === 0 ? "true" : "false"}" tabindex="${idx === 0 ? "0" : "-1"}" data-showcase-tab="${item.id}" data-track="showcase_${item.id}">${escape(item.tab)}</button>`).join("\n        ")}
      </div>
    </div>
    <div class="hero-screen">
      ${h.showcaseTabs.map((item, idx) => `<div class="showcase-panel" role="tabpanel" id="panel-${item.id}" aria-labelledby="tab-${item.id}" data-showcase-panel="${item.id}"${idx === 0 ? ' tabindex="0"' : " hidden"}>
        <figure class="showcase-figure">
          <img src="${root}${item.image}" width="1440" height="900" alt="${escape(item.alt)}"${idx === 0 ? ' fetchpriority="high"' : ' fetchpriority="low" loading="lazy"'} decoding="async">
        </figure>
      </div>`).join("\n      ")}
    </div>
  </div>`;
}

function gallery({ root, url, t }, h) {
  return `<section class="rail-band" id="styles" aria-labelledby="styles-title">
      <div class="rail wrap home-section">
        <div class="section-heading">
          <div>
            <p class="section-eyebrow">${h.stylesEyebrow}</p>
            <h2 class="editorial-h2" id="styles-title"><span>${escape(h.stylesHeadline[0])}</span> <strong>${escape(h.stylesHeadline[1])}</strong></h2>
          </div>
          ${action(h.allStyles, url("docs/styles/"), { icon: "arrow", style: "button-ghost", track: "all_styles" })}
        </div>
        <ul class="sample-gallery">
          ${samples.map(([style, key], index) => {
            const video = `${root}assets/studio-styles/${style}/loop.mp4`;
            const poster = `${root}assets/studio-styles/${style}/poster.webp`;
            const [name, tag] = h.styles[index];
            return `<li>
            <a class="sample-card" aria-labelledby="sample-${key}" href="${video}" data-video="${video}" data-sample-index="${index}" data-track="sample_${key}">
              <span class="sample-frame" aria-hidden="true">
                <img class="sample-poster" src="${poster}" width="1280" height="720" alt="" loading="lazy" decoding="async">
                <video class="sample-preview" muted loop playsinline preload="none"></video>
                <span class="sample-scrim"></span>
                <span class="sample-play">▶</span>
              </span>
              <span class="sample-meta">
                <span class="sample-name" id="sample-${key}">${escape(name)}</span>
                <span class="sample-tag">${escape(tag)}</span>
              </span>
            </a>
          </li>`;
          }).join("\n          ")}
        </ul>
        <a class="text-link gallery-credits" href="${credits}" data-track="sample_credits">${h.credits} <span aria-hidden="true">↗</span></a>
        <dialog class="style-dialog" closedby="any" aria-labelledby="dialog-title">
          <div class="dialog-head">
            <h3 id="dialog-title">${h.sampleTitle}</h3>
            <div class="dialog-controls">
              <button class="dialog-nav" type="button" data-dialog-prev aria-label="${escape(h.prevSample)}">‹</button>
              <button class="dialog-nav" type="button" data-dialog-next aria-label="${escape(h.nextSample)}">›</button>
              <button class="dialog-close" type="button" aria-label="${t.close}" autofocus>×</button>
            </div>
          </div>
          <video class="dialog-video" controls playsinline preload="none"></video>
          <p class="video-error" hidden>${h.sampleError}</p>
          <div class="dialog-links"><a class="dialog-original" href="${root}assets/studio-styles/tech/loop.mp4">${h.sampleOriginal} ↓</a><a href="${credits}">${h.credits} ↗</a></div>
        </dialog>
      </div>
    </section>`;
}

export function home(context) {
  const { lang, root, url, t } = context;
  const h = homeCopy[lang];
  const p = h.reviewPopover;
  const body = `<main id="main">
    <section class="hero" id="top" aria-labelledby="hero-title">
      <div class="rail wrap hero-inner">
        <div class="hero-copy">
          <h1 class="editorial-h1" id="hero-title"><span>${escape(h.headline[0])}</span><br><strong>${escape(h.headline[1])}</strong></h1>
          <p class="hero-subtitle">${escape(h.subtitle)}</p>
          <div class="hero-actions">
            ${action(h.get, "#download", {
              icon: "down",
              style: "button-primary hero-primary-cta",
              track: "hero_download",
              attrs: `data-os-cta data-label-win="${escape(h.getWin)}" data-label-mac-arm="${escape(h.getMacArm)}" data-label-mac-intel="${escape(h.getMacIntel)}"`,
            })}
            ${action(h.film, film, { icon: "play", style: "button-ghost", track: "hero_film" })}
          </div>
          <p class="hero-meta"><a href="#download">${escape(h.alsoOn)}</a></p>
        </div>
        ${showcase(context, h)}
      </div>
    </section>

    <section class="rail-band" id="workflow" aria-labelledby="review-title">
      <div class="rail wrap home-section cinema-split">
        <div class="cinema-copy">
          <p class="section-eyebrow">${escape(h.reviewEyebrow)}</p>
          <h2 class="editorial-h2" id="review-title"><span>${escape(h.reviewHeadline[0])}</span><br><strong>${escape(h.reviewHeadline[1])}</strong></h2>
          <ul class="editorial-points">
            ${h.reviewPoints.map(([title, desc]) => `<li>
              <h3>${escape(title)}</h3>
              <p>${escape(desc)}</p>
            </li>`).join("\n            ")}
          </ul>
          ${action(h.reviewCta, url("docs/workflow/"), { style: "button-ghost", track: "workflow_guide" })}
        </div>
        <div class="cinema-stage" aria-hidden="true">
          <div class="cinema-monitor">
            <video class="cinema-reel" autoplay muted loop playsinline poster="${root}assets/studio-styles/kurzgesagt-flat/poster.webp" preload="metadata">
              <source src="${root}assets/studio-styles/kurzgesagt-flat/loop.mp4" type="video/mp4">
            </video>
            <div class="cinema-monitor-bar">
              <span class="cinema-play-dot"></span>
              <span class="cinema-scrub">
                <span class="cinema-scrub-fill"></span>
                <i class="cinema-pin" style="left:38%"></i>
                <i class="cinema-pin is-secondary" style="left:72%"></i>
              </span>
              <span class="cinema-tc">00:05 / 00:08</span>
            </div>
          </div>
          <div class="review-popover">
            <div class="popover-head">
              <span class="popover-tc"><i class="popover-dot"></i>${escape(p.scene)}</span>
              <span class="popover-qa">${escape(p.qa)}</span>
            </div>
            <p class="popover-note">“${escape(p.note)}”</p>
            <p class="popover-meta">${escape(p.noteMeta)}</p>
            <div class="popover-covers">
              <span class="popover-covers-label">${escape(p.coversLabel)}</span>
              <div class="popover-thumbs">
                <span class="popover-thumb is-active"><img src="${root}assets/studio-styles/kurzgesagt-flat/poster.webp" width="160" height="90" alt="" loading="lazy"><i>A</i></span>
                <span class="popover-thumb thumb-b"><img src="${root}assets/studio-styles/kurzgesagt-flat/poster.webp" width="160" height="90" alt="" loading="lazy"><i>B</i></span>
                <span class="popover-thumb thumb-c"><img src="${root}assets/studio-styles/kurzgesagt-flat/poster.webp" width="160" height="90" alt="" loading="lazy"><i>C</i></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    ${gallery(context, h)}

    <section class="statement-band" aria-labelledby="statement-title">
      <div class="rail wrap statement-inner">
        <h2 class="editorial-h2 statement-h2" id="statement-title"><span>${escape(h.statementHeadline[0])}</span><br><strong>${escape(h.statementHeadline[1])}</strong></h2>
        <div class="statement-metrics">
          ${h.metrics.map(([value, label]) => `<div class="metric-item">
            <strong>${escape(value)}</strong>
            <span>${escape(label)}</span>
          </div>`).join("\n          ")}
        </div>
        ${action(h.statementCta, url("docs/install/"), { style: "button-ghost", track: "statement_install" })}
      </div>
    </section>

    <section class="rail-band" id="agents" aria-labelledby="agents-title">
      <div class="rail wrap home-section">
        <h2 class="editorial-h2 agents-h2" id="agents-title"><span>${escape(h.agentsHeadline[0])}</span><br><strong>${escape(h.agentsHeadline[1])}</strong></h2>
        <ul class="agents-grid">
          ${h.agents.map(([name, desc], idx) => `<li>
            ${agentMark(idx)}
            <h3>${escape(name)}</h3>
            <p>${escape(desc)}</p>
          </li>`).join("\n          ")}
        </ul>
        <p class="agents-foot"><a class="text-link" href="${url("docs/agents/")}" data-track="control_agent_setup">${escape(h.agentsLink)} <span aria-hidden="true">↗</span></a></p>
      </div>
    </section>

    <section class="rail-band" id="faq" aria-labelledby="faq-title">
      <div class="rail wrap home-section faq-section">
        <div class="faq-lead">
          <p class="section-eyebrow">${escape(h.faqEyebrow)}</p>
          <h2 class="editorial-h2" id="faq-title"><strong>${escape(h.faqHeading)}</strong></h2>
        </div>
        <div class="faq-list">${h.faq.map(([question, answer]) => `<details><summary>${escape(question)}</summary><p>${escape(answer)}</p></details>`).join("\n        ")}</div>
      </div>
    </section>

    <section class="download-band" id="download" aria-labelledby="download-title">
      <div class="rail wrap download-inner">
        <div class="download-head">
          <h2 class="editorial-h2 download-h2" id="download-title"><span>${escape(h.downloadHeadline[0])}</span><br><strong>${escape(h.downloadHeadline[1])}</strong></h2>
          <p class="download-lead">${escape(h.downloadIntro)}</p>
        </div>
        <ul class="download-options">
          ${installers.map(([os, architecture, filename, track, osKey]) => `<li>
            <a class="download-option" href="${releaseAsset}Seqvio-Studio-0.1.4-${filename}" data-track="download_${track}" data-os-option="${osKey}">
              <span class="download-os">
                ${osIcon(osKey)}
                <span>
                  <strong>${os} <span class="os-rec-badge" hidden>${escape(h.recommendedBadge)}</span></strong>
                  <small>${architecture}</small>
                </span>
              </span>
              <span class="download-arrow" aria-hidden="true">↓</span>
            </a>
          </li>`).join("\n          ")}
        </ul>
        <div class="download-links">
          <a class="text-link" href="${url("docs/install/")}" data-track="download_guide">${escape(h.readSetup)} <span aria-hidden="true">→</span></a>
          <a class="text-link" href="${release}" data-track="download_release">v0.1.4 · ${t.release} <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  </main>`;
  return layout(context, {
    title: h.title, description: h.description, body, home: true,
    image: lang === "zh" ? "assets/studio-home-zh.webp" : "assets/studio-home-en.webp",
    schema: {
      "@type": "SoftwareApplication",
      name: "Seqvio Studio", description: h.description, url: context.canonical,
      applicationCategory: "MultimediaApplication", operatingSystem: "Windows, macOS",
      softwareVersion: "0.1.4", downloadUrl: release, isAccessibleForFree: true,
    },
  });
}
