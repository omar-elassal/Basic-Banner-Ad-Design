/* ============================================================
   BANNER AD SHOWCASE — main.js
   ============================================================ */

"use strict";

/* ── 1. Scroll-reveal for ad sections ─────────────────────── */
(function initScrollReveal() {
  const sections = document.querySelectorAll(".ad-section");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // stagger each section slightly
          setTimeout(() => {
            entry.target.classList.add("visible");
          }, i * 80);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  sections.forEach((section) => observer.observe(section));
})();


/* ── 2. Ticker duplication (seamless loop) ─────────────────── */
(function setupTicker() {
  const ticker = document.querySelector(".ticker span");
  if (!ticker) return;

  // Duplicate the text so the loop looks infinite
  const original = ticker.textContent;
  ticker.textContent = original + original;
})();


/* ── 3. Half-page banner — mosaic hover micro-interaction ──── */
(function initHalfPageHover() {
  const banner = document.getElementById("banner-half");
  if (!banner) return;

  const cells = banner.querySelectorAll(".hp__cell");

  banner.addEventListener("mouseenter", () => {
    cells.forEach((cell, i) => {
      setTimeout(() => {
        cell.style.filter = "brightness(1.15)";
      }, i * 60);
    });
  });

  banner.addEventListener("mouseleave", () => {
    cells.forEach((cell) => {
      cell.style.filter = "";
    });
  });
})();


/* ── 4. Leaderboard — CTA pulse on hover ───────────────────── */
(function initLeaderboardPulse() {
  const banner = document.getElementById("banner-leaderboard");
  if (!banner) return;

  const cta = banner.querySelector(".cta-btn");
  if (!cta) return;

  banner.addEventListener("mouseenter", () => {
    cta.style.transform = "scale(1.05)";
    cta.style.transition = "transform 0.2s ease";
  });

  banner.addEventListener("mouseleave", () => {
    cta.style.transform = "scale(1)";
  });
})();


/* ── 5. Medium rect — discount counter animation ───────────── */
(function initMrecCounter() {
  const mrec = document.getElementById("banner-mrec");
  if (!mrec) return;

  const discount = mrec.querySelector(".mrec__discount");
  if (!discount) return;

  let animated = false;

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && !animated) {
        animated = true;
        animateCount(discount, 0, 50, 800);
        observer.disconnect();
      }
    },
    { threshold: 0.5 }
  );

  observer.observe(mrec);

  function animateCount(el, from, to, duration) {
    const sup = el.querySelector("sup");
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const value = Math.round(from + (to - from) * eased);

      // Rebuild content preserving <sup>
      el.innerHTML = value + (sup ? sup.outerHTML : "<sup>%</sup>");

      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }
})();


/* ── 6. Mobile banner — shimmer effect ─────────────────────── */
(function initMobileShimmer() {
  const banner = document.getElementById("banner-mobile");
  if (!banner) return;

  // Inject shimmer element
  const shimmer = document.createElement("div");
  shimmer.style.cssText = `
    position: absolute;
    top: 0; left: -100%; width: 60%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent);
    pointer-events: none;
    animation: shimmer 3s ease-in-out infinite;
  `;

  // Add keyframes via a style tag
  const style = document.createElement("style");
  style.textContent = `
    @keyframes shimmer {
      0%   { left: -100%; }
      50%  { left: 140%; }
      100% { left: 140%; }
    }
  `;
  document.head.appendChild(style);

  banner.style.position = "relative";
  banner.style.overflow = "hidden";
  banner.appendChild(shimmer);
})();


/* ── 7. Console branding ────────────────────────────────────── */
console.log(
  "%c⬛ BANNER AD SHOWCASE",
  "font-size:18px;font-weight:bold;color:#e8ff4d;background:#0d0d0d;padding:8px 16px;border-radius:4px;"
);
console.log("%cStatic IAB banner demos — all animations CSS/JS only.", "color:#888;font-size:12px;");
