const KIWI_COLLECTE_URL = "#kiwi-collecte-pending";

(function () {
  "use strict";

  const SITE_URL = "https://akdirazan.com";
  const WHATSAPP_MESSAGE =
    "Hello Humanity, please read baby Razan Akdi's verified medical appeal (SMA Type 1) and help share her voice: " +
    SITE_URL;
  const WHATSAPP_URL = "https://wa.me/?text=" + encodeURIComponent(WHATSAPP_MESSAGE);
  const IS_KIWI_PENDING = KIWI_COLLECTE_URL === "#kiwi-collecte-pending";

  let lastFocusedElement = null;
  let activeModal = null;

  /* ========================================================================
     Focus Trap & Modal Helpers
     ======================================================================== */
  function getFocusableElements(container) {
    return Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      )
    ).filter(function (el) {
      return el.offsetParent !== null;
    });
  }

  function handleFocusTrap(event) {
    if (event.key !== "Tab" || !activeModal) return;
    const focusables = getFocusableElements(activeModal);
    if (!focusables.length) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function openOverlay(overlayEl, focusTarget) {
    lastFocusedElement = document.activeElement;
    activeModal = overlayEl;
    overlayEl.hidden = false;
    overlayEl.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    document.addEventListener("keydown", handleFocusTrap);

    window.requestAnimationFrame(function () {
      if (focusTarget) {
        focusTarget.focus();
      } else {
        const focusables = getFocusableElements(overlayEl);
        if (focusables.length) focusables[0].focus();
      }
    });
  }

  function closeOverlay(overlayEl) {
    if (!overlayEl || overlayEl.hidden) return;
    overlayEl.hidden = true;
    overlayEl.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    document.removeEventListener("keydown", handleFocusTrap);
    activeModal = null;

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
    lastFocusedElement = null;
  }

  /* ========================================================================
     1. Kiwi Collecte CTA Wiring & Pending Modal
     ======================================================================== */
  const kiwiModal = document.getElementById("kiwi-modal");
  const kiwiCloseBtn = kiwiModal ? kiwiModal.querySelector("[data-modal-close]") : null;
  const kiwiCtas = document.querySelectorAll("[data-kiwi-cta]");
  const kiwiStatusNotes = document.querySelectorAll("[data-kiwi-status-text]");

  kiwiCtas.forEach(function (cta) {
    cta.setAttribute("href", KIWI_COLLECTE_URL);

    if (IS_KIWI_PENDING) {
      cta.removeAttribute("target");
      cta.removeAttribute("rel");
      cta.addEventListener("click", function (event) {
        if (cta.getAttribute("href") === "#kiwi-collecte-pending") {
          event.preventDefault();
          if (kiwiModal) {
            openOverlay(kiwiModal, kiwiCloseBtn);
          }
        }
      });
    } else {
      cta.setAttribute("target", "_blank");
      cta.setAttribute("rel", "noopener noreferrer");
    }
  });

  if (!IS_KIWI_PENDING) {
    kiwiStatusNotes.forEach(function (note) {
      note.textContent = "Opens Razan's verified fundraising campaign on Kiwi Collecte.";
    });
  }

  if (kiwiModal) {
    if (kiwiCloseBtn) {
      kiwiCloseBtn.addEventListener("click", function () {
        closeOverlay(kiwiModal);
      });
    }

    kiwiModal.addEventListener("click", function (event) {
      if (event.target === kiwiModal) {
        closeOverlay(kiwiModal);
      }
    });
  }

  /* ========================================================================
     2. WhatsApp Share & Copy Link
     ======================================================================== */
  document.querySelectorAll("[data-whatsapp-share]").forEach(function (link) {
    link.setAttribute("href", WHATSAPP_URL);
  });

  const toastEl = document.getElementById("copy-toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.hidden = true;
    }, 2800);
  }

  function fallbackCopyText(text) {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    temp.style.pointerEvents = "none";
    document.body.appendChild(temp);
    temp.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (_err) {
      copied = false;
    }
    document.body.removeChild(temp);
    return copied;
  }

  document.querySelectorAll("[data-copy-link]").forEach(function (btn) {
    const labelEl = btn.querySelector("[data-copy-label]");
    const defaultLabel = labelEl ? labelEl.textContent : "Copy Link";
    let resetTimer = null;

    function markCopied() {
      if (labelEl) {
        labelEl.textContent = "Link Copied!";
        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(function () {
          labelEl.textContent = defaultLabel;
        }, 2200);
      }
      showToast("Link copied: " + SITE_URL);
    }

    btn.addEventListener("click", function () {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard
          .writeText(SITE_URL)
          .then(markCopied)
          .catch(function () {
            if (fallbackCopyText(SITE_URL)) {
              markCopied();
            } else {
              showToast("Please copy: " + SITE_URL);
            }
          });
      } else if (fallbackCopyText(SITE_URL)) {
        markCopied();
      } else {
        showToast("Please copy: " + SITE_URL);
      }
    });
  });

  /* ========================================================================
     3. Medical Document Lightbox with Zoom & Pan
     ======================================================================== */
  const docTriggers = Array.from(document.querySelectorAll(".doc-trigger"));
  const lightbox = document.getElementById("doc-lightbox");
  const lbImage = document.getElementById("lightbox-image");
  const lbViewport = document.getElementById("lightbox-viewport");
  const lbTitle = document.getElementById("lightbox-title");
  const lbMeta = document.getElementById("lightbox-meta");
  const lbSummary = document.getElementById("lightbox-summary");
  const lbCounter = document.getElementById("lightbox-counter");
  const lbZoomLevel = document.getElementById("lightbox-zoom-level");
  const lbZoomIn = document.getElementById("lightbox-zoom-in");
  const lbZoomOut = document.getElementById("lightbox-zoom-out");
  const lbZoomReset = document.getElementById("lightbox-zoom-reset");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");
  const lbClose = document.getElementById("lightbox-close");

  const ZOOM_STEPS = [1, 1.5, 2, 2.5];
  let currentDocIndex = 0;
  let zoomIndex = 0;
  let fittedBaseWidth = 0;

  // Drag-to-pan state
  let isPointerDown = false;
  let didDrag = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let scrollStartLeft = 0;
  let scrollStartTop = 0;

  function applyZoom() {
    if (!lbImage || !lbViewport) return;
    const scale = ZOOM_STEPS[zoomIndex];

    if (scale === 1) {
      lbViewport.classList.remove("is-zoomed");
      lbImage.style.width = "";
      lbViewport.scrollTo(0, 0);
      window.requestAnimationFrame(function () {
        const rect = lbImage.getBoundingClientRect();
        if (rect.width > 0) {
          fittedBaseWidth = rect.width;
        }
      });
    } else {
      if (!fittedBaseWidth) {
        const rect = lbImage.getBoundingClientRect();
        fittedBaseWidth = rect.width || Math.min(window.innerWidth - 100, 620);
      }
      const prevScrollRatioX =
        lbViewport.scrollWidth > lbViewport.clientWidth
          ? (lbViewport.scrollLeft + lbViewport.clientWidth / 2) / lbViewport.scrollWidth
          : 0.5;
      const prevScrollRatioY =
        lbViewport.scrollHeight > lbViewport.clientHeight
          ? (lbViewport.scrollTop + lbViewport.clientHeight / 2) / lbViewport.scrollHeight
          : 0.35;

      lbViewport.classList.add("is-zoomed");
      lbImage.style.width = Math.round(fittedBaseWidth * scale) + "px";

      window.requestAnimationFrame(function () {
        const targetX = prevScrollRatioX * lbViewport.scrollWidth - lbViewport.clientWidth / 2;
        const targetY = prevScrollRatioY * lbViewport.scrollHeight - lbViewport.clientHeight / 2;
        lbViewport.scrollTo(Math.max(0, targetX), Math.max(0, targetY));
      });
    }

    if (lbZoomLevel) {
      lbZoomLevel.textContent = Math.round(scale * 100) + "%";
    }
    if (lbZoomOut) lbZoomOut.disabled = zoomIndex === 0;
    if (lbZoomIn) lbZoomIn.disabled = zoomIndex === ZOOM_STEPS.length - 1;
    if (lbZoomReset) lbZoomReset.disabled = zoomIndex === 0;
  }

  function renderDocument(index) {
    if (!docTriggers.length || !lbImage) return;
    currentDocIndex = (index + docTriggers.length) % docTriggers.length;
    const trigger = docTriggers[currentDocIndex];
    const thumbImg = trigger.querySelector("img");

    zoomIndex = 0;
    fittedBaseWidth = 0;
    lbViewport.classList.remove("is-zoomed");
    lbImage.style.width = "";

    lbImage.src = trigger.getAttribute("data-doc-src") || "";
    lbImage.alt = thumbImg ? thumbImg.alt : trigger.getAttribute("data-doc-title") || "";
    if (lbTitle) lbTitle.textContent = trigger.getAttribute("data-doc-title") || "";
    if (lbMeta) lbMeta.textContent = trigger.getAttribute("data-doc-meta") || "";
    if (lbSummary) lbSummary.textContent = trigger.getAttribute("data-doc-summary") || "";
    if (lbCounter) lbCounter.textContent = currentDocIndex + 1 + " / " + docTriggers.length;

    applyZoom();
  }

  if (lightbox && lbImage && lbViewport) {
    lbImage.addEventListener("load", function () {
      if (zoomIndex === 0) {
        const rect = lbImage.getBoundingClientRect();
        if (rect.width > 0) {
          fittedBaseWidth = rect.width;
        }
      }
    });

    docTriggers.forEach(function (trigger, idx) {
      trigger.addEventListener("click", function () {
        renderDocument(idx);
        openOverlay(lightbox, lbClose);
      });
    });

    if (lbClose) {
      lbClose.addEventListener("click", function () {
        closeOverlay(lightbox);
      });
    }

    if (lbPrev) {
      lbPrev.addEventListener("click", function () {
        renderDocument(currentDocIndex - 1);
      });
    }

    if (lbNext) {
      lbNext.addEventListener("click", function () {
        renderDocument(currentDocIndex + 1);
      });
    }

    if (lbZoomIn) {
      lbZoomIn.addEventListener("click", function () {
        if (zoomIndex < ZOOM_STEPS.length - 1) {
          zoomIndex += 1;
          applyZoom();
        }
      });
    }

    if (lbZoomOut) {
      lbZoomOut.addEventListener("click", function () {
        if (zoomIndex > 0) {
          zoomIndex -= 1;
          applyZoom();
        }
      });
    }

    if (lbZoomReset) {
      lbZoomReset.addEventListener("click", function () {
        zoomIndex = 0;
        applyZoom();
      });
    }

    // Tap/click image to toggle zoom; click empty dark viewport to close
    lbImage.addEventListener("click", function (event) {
      event.stopPropagation();
      if (didDrag) {
        didDrag = false;
        return;
      }
      zoomIndex = zoomIndex === 0 ? 2 : 0;
      applyZoom();
    });

    lbViewport.addEventListener("click", function (event) {
      if (event.target === lbViewport && !didDrag) {
        closeOverlay(lightbox);
      }
      didDrag = false;
    });

    // Mouse drag-to-pan when zoomed
    lbViewport.addEventListener("mousedown", function (event) {
      if (zoomIndex === 0 || event.button !== 0) return;
      isPointerDown = true;
      didDrag = false;
      dragStartX = event.clientX;
      dragStartY = event.clientY;
      scrollStartLeft = lbViewport.scrollLeft;
      scrollStartTop = lbViewport.scrollTop;
      lbViewport.classList.add("is-dragging");
    });

    window.addEventListener("mousemove", function (event) {
      if (!isPointerDown) return;
      const dx = event.clientX - dragStartX;
      const dy = event.clientY - dragStartY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
        didDrag = true;
      }
      lbViewport.scrollLeft = scrollStartLeft - dx;
      lbViewport.scrollTop = scrollStartTop - dy;
    });

    window.addEventListener("mouseup", function () {
      if (!isPointerDown) return;
      isPointerDown = false;
      lbViewport.classList.remove("is-dragging");
    });

    // Recalculate fitted base width on resize when at 100%
    window.addEventListener("resize", function () {
      if (!lightbox.hidden && zoomIndex === 0) {
        const rect = lbImage.getBoundingClientRect();
        if (rect.width > 0) {
          fittedBaseWidth = rect.width;
        }
      }
    });
  }

  /* ========================================================================
     4. Global Keyboard Shortcuts for Modals & Lightbox
     ======================================================================== */
  document.addEventListener("keydown", function (event) {
    if (kiwiModal && !kiwiModal.hidden) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeOverlay(kiwiModal);
      }
      return;
    }

    if (lightbox && !lightbox.hidden) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeOverlay(lightbox);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        renderDocument(currentDocIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        renderDocument(currentDocIndex + 1);
      } else if (event.key === "+" || event.key === "=") {
        event.preventDefault();
        if (zoomIndex < ZOOM_STEPS.length - 1) {
          zoomIndex += 1;
          applyZoom();
        }
      } else if (event.key === "-" || event.key === "_") {
        event.preventDefault();
        if (zoomIndex > 0) {
          zoomIndex -= 1;
          applyZoom();
        }
      } else if (event.key === "0") {
        event.preventDefault();
        zoomIndex = 0;
        applyZoom();
      }
    }
  });

  /* ========================================================================
     5. Subtle Progressive Scroll Reveal
     ======================================================================== */
  const revealNodes = document.querySelectorAll("[data-reveal]");
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReducedMotion && "IntersectionObserver" in window && revealNodes.length) {
    document.documentElement.classList.add("js-ready");
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.05 }
    );

    revealNodes.forEach(function (node) {
      observer.observe(node);
    });
  }
})();
