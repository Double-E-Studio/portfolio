/* ============================================
   DOUBLE-E STUDIO — script.js
   ============================================ */

(function () {
  'use strict';

  /* ─── Navbar hairline appears once you scroll ─── */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ─── Hamburger menu ─────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const open = hamburger.classList.toggle('open');
      navLinks.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ─── Anchor scroll, offset for the fixed navbar ─── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.getElementById(anchor.getAttribute('href').slice(1));
      if (!target) return;
      e.preventDefault();
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - 80,
        behavior: reduced ? 'auto' : 'smooth'
      });
    });
  });

  /* ─── Active nav link ─────────────────────── */
  (function initActiveNav() {
    const links = document.querySelectorAll('.nav-links a:not(.nav-cta)');
    if (!links.length) return;

    const setActive = (href) => links.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === href);
    });

    if (window.location.pathname.endsWith('contact.html')) {
      setActive('contact.html');
      return;
    }

    const apps = document.getElementById('apps');
    const update = () => {
      setActive(apps && window.scrollY >= apps.offsetTop - 150 ? '#apps' : 'index.html');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
  })();

  /* ─── Footer year ─────────────────────────── */
  document.querySelectorAll('.year').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

})();
