/* =========================================================
   Portfolio · Dark — interactions
   Progressive enhancement: every effect here is opt-in, so the page is
   fully readable with JS disabled or if this file fails to load.
   ========================================================= */
(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("[data-spy]"));
  const hasIO = "IntersectionObserver" in window;

  /* ---------- 1. Navigation -------------------------------------------
     One delegated listener for every in-page anchor (nav links, "See More"
     and the project cards). Placeholder `href="#"` links no longer yank the
     page to the top, and the active state is a class so that :hover is
     never blocked by a leftover inline style.                          */

  let activeId = "";
  // A link click pins its own section: the last sections of a short page can
  // never reach the spy line, so position alone would highlight the wrong one.
  let pinnedId = null;

  const setActive = (id) => {
    if (id === activeId) return;
    activeId = id;

    for (const link of navLinks) {
      const isActive = link.hash === `#${id}`;
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
  };

  document.addEventListener(
    "click",
    (event) => {
      const link = event.target.closest("a[href^='#']");
      if (!link) return;

      // placeholder project links — do nothing instead of jumping to #top
      if (link.getAttribute("href") === "#") {
        event.preventDefault();
        return;
      }

      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({
        behavior: reduceMotion.matches ? "auto" : "smooth",
        block: "start",
      });

      if (window.location.hash !== link.hash) {
        window.history.replaceState(null, "", link.hash);
      }

      pinnedId = target.id;
      setActive(target.id);
    },
    { passive: false }
  );

  /* ---------- 2. Scroll spy ------------------------------------------
     Offsets are measured once (and again on resize / font load), so the
     scroll handler only reads scrollY inside a rAF — no layout thrashing.
     Nothing is highlighted while the hero is on screen.                */

  let tops = [];

  const measure = () => {
    tops = sections.map((section) => ({
      id: section.id,
      top: section.getBoundingClientRect().top + window.scrollY,
    }));
  };

  const update = () => {
    if (pinnedId) return;

    const line = window.scrollY + window.innerHeight * 0.3;
    let current = "";
    for (const entry of tops) {
      if (entry.top <= line) current = entry.id;
    }
    setActive(current);
  };

  if (sections.length) {
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    };

    measure();
    update();

    window.addEventListener("scroll", onScroll, { passive: true });

    // any real interaction means the user is driving again → drop the pin
    const release = () => {
      if (pinnedId === null) return;
      pinnedId = null;
      update();
    };

    for (const type of ["wheel", "touchstart", "pointerdown"]) {
      window.addEventListener(type, release, { passive: true });
    }

    window.addEventListener("keydown", (event) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) {
        release();
      }
    });
    window.addEventListener(
      "resize",
      () => {
        measure();
        update();
      },
      { passive: true }
    );
    window.addEventListener("load", () => {
      measure();
      update();
    });

    // webfonts change text height → offsets must be re-measured
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        measure();
        update();
      });
    }
  }

  /* ---------- 3. Reveal on first view ---------------------------------
     Classes are attached from JS, so the content is never hidden for
     users without scripting. Each section is unobserved once shown.     */

  if (hasIO && !reduceMotion.matches) {
    const revealables = [document.querySelector(".profile"), ...sections].filter(Boolean);

    for (const el of revealables) el.classList.add("reveal");

    const reveal = new IntersectionObserver(
      (entries, observer) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
    );

    for (const el of revealables) reveal.observe(el);
  }


  /* ---------- 5. Sticker viewer --------------------------------------
     Clicking a sticker opens it, scaled up, in the middle of the screen.
     The clone keeps the paper, notch and perforation, so what zooms is the
     sticker itself — not a bare screenshot.                           */

  const viewer = document.getElementById("sticker-viewer");

  if (viewer && typeof viewer.showModal === "function") {
    const stage = viewer.querySelector(".lightbox__stage");
    const closeBtn = viewer.querySelector(".lightbox__close");

    let lastTrigger = null;

    const fitScale = () => {
      // sticker is authored at 156 × 102
      const byWidth = (window.innerWidth * 0.8) / 156;
      const byHeight = (window.innerHeight * 0.72) / 102;
      const scale = Math.min(byWidth, byHeight);
      viewer.style.setProperty("--lb-scale", Math.max(1.4, Math.min(scale, 3.6)).toFixed(3));
    };

    const openViewer = (trigger) => {
      const clone = document.createElement("div");
      clone.className = trigger.className;
      clone.innerHTML = trigger.innerHTML;
      clone.setAttribute("role", "img");
      clone.setAttribute("aria-label", trigger.getAttribute("aria-label") || "Screenshot");

      stage.replaceChildren(clone);
      fitScale();

      lastTrigger = trigger;
      viewer.classList.remove("is-closing");

      // reserve the scrollbar's width before it disappears, so the page
      // underneath does not jump sideways while the viewer is open
      const root = document.documentElement;
      root.style.setProperty(
        "--sbw",
        `${window.innerWidth - root.clientWidth}px`
      );
      root.classList.add("is-locked");
      viewer.showModal();

      // restart the entry animation
      clone.style.animation = "none";
      void clone.offsetWidth;
      clone.style.animation = "";

      closeBtn.focus({ preventScroll: true });
    };

    const closeViewer = () => {
      if (!viewer.open || viewer.classList.contains("is-closing")) return;

      const sticker = stage.firstElementChild;
      let closed = false;

      const finish = () => {
        if (closed) return;
        closed = true;
        viewer.close();
      };

      if (sticker && !reduceMotion.matches) {
        viewer.classList.add("is-closing");
        sticker.addEventListener("animationend", finish, { once: true });
        setTimeout(finish, 260); // safety net
      } else {
        finish();
      }
    };

    // clicking the sticker opens it — it sits above the card link
    document.addEventListener("click", (event) => {
      const sticker = event.target.closest(".ticket");
      if (!sticker || sticker.closest(".lightbox")) return;
      event.preventDefault();
      openViewer(sticker);
    });

    closeBtn.addEventListener("click", closeViewer);

    // backdrop click (the stage fills the dialog, so treat it as backdrop)
    viewer.addEventListener("click", (event) => {
      if (event.target === viewer || event.target === stage) closeViewer();
    });

    viewer.addEventListener("close", () => {
      document.documentElement.classList.remove("is-locked");
      viewer.classList.remove("is-closing");
      stage.replaceChildren();
      if (lastTrigger && document.contains(lastTrigger)) {
        lastTrigger.focus({ preventScroll: true });
      }
      lastTrigger = null;
    });

    window.addEventListener("resize", () => {
      if (viewer.open) fitScale();
    });
  }

  /* ---------- 4. Initial state ----------------------------------------
     Nothing is highlighted at the top of the page (matching the design);
     deep links still highlight their own section immediately.          */

  if (window.location.hash) {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) setActive(target.id);
  }
})();
