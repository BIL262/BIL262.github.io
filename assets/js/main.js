/* ==========================================================================
   CSN-VaR Project Archive — Clean Navigation, Timeline Filter, Track Toggle,
   Inline PDF Viewer, and Figure Zoom Lightbox
   ========================================================================== */

(function () {
    "use strict";

    const VALID_TABS = ["overview", "timeline", "trials", "model", "results", "papers"];

    function activateTab(tabId, updateHash) {
        const target = VALID_TABS.includes(tabId) ? tabId : "overview";

        document.querySelectorAll(".nav-btn").forEach((btn) => {
            const isMatch = btn.getAttribute("data-tab") === target;
            btn.classList.toggle("active", isMatch);
            btn.setAttribute("aria-selected", isMatch ? "true" : "false");
        });

        document.querySelectorAll(".tab-section").forEach((sec) => {
            sec.classList.toggle("active", sec.id === "sec-" + target);
        });

        if (updateHash) {
            history.replaceState(null, "", "#" + target);
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    }

    document.addEventListener("DOMContentLoaded", function () {
        // 1. Top category tab switching + quick jump buttons
        document.querySelectorAll("[data-tab]").forEach((el) => {
            el.addEventListener("click", function (e) {
                e.preventDefault();
                const tabId = el.getAttribute("data-tab");
                activateTab(tabId, true);
            });
        });

        // Initial hash load
        const initHash = (window.location.hash || "").replace("#", "").trim();
        activateTab(initHash || "overview", false);

        window.addEventListener("hashchange", function () {
            const h = (window.location.hash || "").replace("#", "").trim();
            if (h) activateTab(h, false);
        });

        // 2. 14-Week Timeline phase filter
        document.querySelectorAll("[data-phase-filter]").forEach((btn) => {
            btn.addEventListener("click", function () {
                const phase = btn.getAttribute("data-phase-filter");
                document.querySelectorAll("[data-phase-filter]").forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");

                document.querySelectorAll(".tl-item").forEach((item) => {
                    if (phase === "all" || item.getAttribute("data-phase") === phase) {
                        item.style.display = "block";
                    } else {
                        item.style.display = "none";
                    }
                });
            });
        });

        // 3. Empirical Results sub-view toggle (view1 / view2 / view3)
        document.querySelectorAll("[data-track-btn]").forEach((btn) => {
            btn.addEventListener("click", function () {
                const track = btn.getAttribute("data-track-btn");
                document.querySelectorAll("[data-track-btn]").forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");

                document.querySelectorAll("[data-track-panel]").forEach((panel) => {
                    panel.style.display = panel.getAttribute("data-track-panel") === track ? "block" : "none";
                });
            });
        });

        // 4. Inline PDF Previewer in Papers & Files tab
        const previewBox = document.getElementById("pdf-preview-box");
        const previewFrame = document.getElementById("pdf-preview-frame");
        const previewTitle = document.getElementById("pdf-preview-title");
        const previewClose = document.getElementById("pdf-preview-close");

        document.querySelectorAll("[data-preview-pdf]").forEach((btn) => {
            btn.addEventListener("click", function () {
                const src = btn.getAttribute("data-preview-pdf");
                const title = btn.getAttribute("data-preview-title") || "문서 미리보기";
                if (previewBox && previewFrame) {
                    previewTitle.textContent = title;
                    previewFrame.setAttribute("src", src);
                    previewBox.classList.add("open");
                    previewBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
                }
            });
        });

        if (previewClose && previewBox && previewFrame) {
            previewClose.addEventListener("click", function () {
                previewBox.classList.remove("open");
                previewFrame.setAttribute("src", "");
            });
        }

        // 5. Figure click-to-zoom lightbox
        const lightbox = document.getElementById("fig-lightbox");
        const lightboxImg = document.getElementById("fig-lightbox-img");
        const lightboxClose = document.getElementById("fig-lightbox-close");

        document.querySelectorAll(".figure-card img").forEach((img) => {
            img.addEventListener("click", function () {
                if (lightbox && lightboxImg) {
                    lightboxImg.setAttribute("src", img.getAttribute("src"));
                    lightboxImg.setAttribute("alt", img.getAttribute("alt") || "");
                    lightbox.classList.add("open");
                }
            });
        });

        function closeLightbox() {
            if (lightbox && lightboxImg) {
                lightbox.classList.remove("open");
                lightboxImg.setAttribute("src", "");
            }
        }

        if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
        if (lightbox) {
            lightbox.addEventListener("click", function (e) {
                if (e.target === lightbox) closeLightbox();
            });
        }
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") closeLightbox();
        });
    });
})();
