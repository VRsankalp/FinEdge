/* ==========================================================================
   FINEDGE — MAIN.JS
   --------------------------------------------------------------------------
   Site-wide behavior loaded on every page: mobile nav, scroll reveal,
   and the footer copyright year. Page-specific scripts (e.g. form
   validation) live in their own files and are loaded IN ADDITION to
   this one — see the bottom of each page's HTML.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initScrollReveal();
  setFooterYear();
});

/* If js/includes.js injected the header/footer AFTER this file already
   ran its DOMContentLoaded setup, re-run the parts that depend on that
   markup existing. Harmless no-op if includes.js isn't used at all. */
document.addEventListener('finedge:include-loaded', (e) => {
  if (e.detail.name === 'header') initMobileNav();
  if (e.detail.name === 'footer') setFooterYear();
});

/* --------------------------------------------------------------------
   1. MOBILE NAV TOGGLE
   Opens/closes the .main-nav panel and keeps aria-expanded in sync for
   screen readers. Closes automatically when a link inside is clicked
   (so navigating doesn't leave the menu stuck open on return).
   -------------------------------------------------------------------- */
function initMobileNav() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');

  if (!toggle || !nav) return; // page hasn't included the header yet

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('.main-nav__link').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* --------------------------------------------------------------------
   2. SCROLL REVEAL
   Any element with class="reveal" fades/rises into place the first
   time it enters the viewport. Uses IntersectionObserver (no scroll
   event listeners, so it's cheap). Skips entirely if the user has
   requested reduced motion — elements just show immediately.
   -------------------------------------------------------------------- */
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (prefersReducedMotion) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); // reveal once, not every scroll
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------
   3. FOOTER YEAR
   Keeps "© 2026 FinEdge" accurate without hand-editing 13 files every
   January. Requires <span id="footer-year"> in the footer markup.
   -------------------------------------------------------------------- */
function setFooterYear() {
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}
