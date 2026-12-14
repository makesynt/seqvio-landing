(() => {
  /* 1. Interactive 3-Tab Studio Showcase (accessible tabs + keyboard arrows) */
  const showcase = document.querySelector("[data-showcase]");
  if (showcase) {
    const tabs = [...showcase.querySelectorAll("[data-showcase-tab]")];
    const panels = [...showcase.querySelectorAll("[data-showcase-panel]")];

    function selectTab(target, focus = false) {
      const id = target.dataset.showcaseTab;
      for (const tab of tabs) {
        const active = tab === target;
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
      }
      for (const panel of panels) {
        const active = panel.dataset.showcasePanel === id;
        panel.hidden = !active;
        if (active) panel.setAttribute("tabindex", "0");
        else panel.removeAttribute("tabindex");
      }
      if (focus) target.focus();
      target.scrollIntoView?.({ block: "nearest", inline: "nearest" });
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => selectTab(tab));
      tab.addEventListener("keydown", (event) => {
        let next = null;
        if (event.key === "ArrowRight") next = tabs[(index + 1) % tabs.length];
        else if (event.key === "ArrowLeft") next = tabs[(index - 1 + tabs.length) % tabs.length];
        else if (event.key === "Home") next = tabs[0];
        else if (event.key === "End") next = tabs[tabs.length - 1];
        if (!next) return;
        event.preventDefault();
        selectTab(next, true);
      });
    });
  }

  /* 2. Smart OS Detection for Hero Download CTA & Recommended Installer Card */
  const osCta = document.querySelector("[data-os-cta]");
  if (osCta) {
    const ua = navigator.userAgent || "";
    const platform = navigator.userAgentData?.platform || navigator.platform || "";
    let osKey = "";
    if (/win/i.test(platform) || /windows/i.test(ua)) osKey = "win";
    else if (/mac/i.test(platform) || /macintosh/i.test(ua)) osKey = "mac-arm";

    if (osKey) {
      const card = document.querySelector(`[data-os-option="${osKey}"]`);
      if (card) {
        card.classList.add("is-recommended");
        const badge = card.querySelector(".os-rec-badge");
        if (badge) badge.hidden = false;
        const label =
          osKey === "win"
            ? osCta.dataset.labelWin
            : osKey === "mac-arm"
              ? osCta.dataset.labelMacArm
              : osCta.dataset.labelMacIntel;
        if (label) {
          const icon = osCta.querySelector(".btn-icon");
          osCta.textContent = label + " ";
          if (icon) osCta.appendChild(icon);
        }
      }
    }
  }

  /* 3. Showreel Hover MP4 Preview + Modal Dialog (light-dismiss + top-layer exit fallback) */
  const cards = [...document.querySelectorAll(".sample-card")];
  const dialog = document.querySelector(".style-dialog");
  const dialogTitle = document.querySelector("#dialog-title");
  const dialogVideo = document.querySelector(".dialog-video");
  const dialogOriginal = document.querySelector(".dialog-original");
  const dialogError = document.querySelector(".video-error");
  const prevButton = document.querySelector("[data-dialog-prev]");
  const nextButton = document.querySelector("[data-dialog-next]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activePreview = null;
  let currentSampleIndex = 0;

  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
      return false;
    }
    const probe = document.createElement("div");
    probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = "none";
    supportsDisplayTransition = getComputedStyle(probe).display === "block";
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return Boolean(window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay());
  }

  async function closeTopLayer(element) {
    if (!element?.open) return;
    if (!supportsTopLayerExit()) {
      element.setAttribute("data-closing", "");
      const animations = element.getAnimations?.({ subtree: true }) || [];
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((resolve) => setTimeout(resolve, 600)),
        ]);
      }
      if (!element.hasAttribute("data-closing")) return;
      element.removeAttribute("data-closing");
    }
    element.close();
  }

  function stopPreview() {
    if (!activePreview) return;
    activePreview.pause();
    activePreview.classList.remove("is-playing");
    activePreview = null;
  }

  function loadDialogSample(index) {
    if (!cards.length || !dialog) return;
    currentSampleIndex = ((index % cards.length) + cards.length) % cards.length;
    const card = cards[currentSampleIndex];
    dialogError.hidden = true;
    dialogTitle.textContent = card.querySelector(".sample-name")?.textContent || "";
    dialogOriginal.href = card.href;
    dialogVideo.src = card.dataset.video;
    dialogVideo.play().catch(() => {
      // Native controls remain available if playback needs another gesture.
    });
  }

  cards.forEach((card, index) => {
    const preview = card.querySelector(".sample-preview");

    card.addEventListener("pointerenter", (event) => {
      if (
        event.pointerType === "touch" ||
        reducedMotion.matches ||
        navigator.connection?.saveData ||
        document.hidden ||
        dialog?.open
      ) {
        return;
      }
      stopPreview();
      activePreview = preview;
      if (!preview.hasAttribute("src")) preview.src = card.dataset.video;
      preview.play().catch(() => {
        // Keep poster visible if autoplay is unavailable.
      });
    });

    card.addEventListener("pointerleave", () => {
      if (activePreview === preview) stopPreview();
    });

    preview.addEventListener("playing", () => {
      if (activePreview === preview) preview.classList.add("is-playing");
    });

    preview.addEventListener("error", () => {
      if (activePreview === preview) stopPreview();
    });

    if (!dialog || typeof dialog.showModal !== "function") return;
    card.setAttribute("aria-haspopup", "dialog");
    card.addEventListener("click", (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      event.preventDefault();
      stopPreview();
      dialog.removeAttribute("data-closing");
      dialog.showModal();
      loadDialogSample(index);
      window.seqvioAnalytics?.record("sample_open");
    });
  });

  if (dialog) {
    document.querySelector(".dialog-close")?.addEventListener("click", () => closeTopLayer(dialog));
    prevButton?.addEventListener("click", () => loadDialogSample(currentSampleIndex - 1));
    nextButton?.addEventListener("click", () => loadDialogSample(currentSampleIndex + 1));

    // Route native close requests (Esc, closedby light dismiss) through animated exit fallback
    dialog.addEventListener("cancel", (event) => {
      if (supportsTopLayerExit()) return;
      event.preventDefault();
      closeTopLayer(dialog);
    });

    // Mandatory fallback for browsers without <dialog closedby="any"> support (e.g. Safari)
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      dialog.addEventListener("click", (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isDialogContent =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (isDialogContent) return;
        closeTopLayer(dialog);
      });
    }

    dialogVideo?.addEventListener("error", () => {
      if (dialog.open) dialogError.hidden = false;
    });

    dialog.addEventListener("close", () => {
      dialog.removeAttribute("data-closing");
      dialogVideo.pause();
      dialogVideo.removeAttribute("src");
      dialogVideo.load();
    });
  }

  const cinemaReel = document.querySelector(".cinema-reel");
  function syncCinemaReel() {
    if (!cinemaReel) return;
    if (reducedMotion.matches || document.hidden) cinemaReel.pause();
    else cinemaReel.play().catch(() => {});
  }
  syncCinemaReel();

  reducedMotion.addEventListener?.("change", () => {
    stopPreview();
    syncCinemaReel();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopPreview();
    syncCinemaReel();
  });
})();
