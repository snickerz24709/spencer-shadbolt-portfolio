import '../css/main.css';
import '../css/hero.css';
import '../css/work.css';
import '../css/section-nav.css';
import '../css/about.css';
import '../css/contact.css';
import 'glightbox/dist/css/glightbox.min.css';

import { site } from '../data/portfolio.js';
import { initCursor } from './cursor.js';
import { initScroll, initScrollAnimations } from './scroll.js';
import { initNav } from './nav.js';
import { animateHero } from './hero.js';
import { initGallery } from './gallery.js';
import { initSectionNav } from './section-nav.js';

// ─── Populate dynamic content from data file ──────────────────────────────────

function populateContent() {
  // Site name
  document.querySelectorAll('[data-site-name]').forEach((el) => {
    el.textContent = site.name;
  });

  // Tagline
  document.querySelectorAll('[data-site-tagline]').forEach((el) => {
    el.textContent = site.tagline;
  });

  // Email
  document.querySelectorAll('[data-site-email]').forEach((el) => {
    el.textContent = site.email;
    if (el.tagName === 'A') el.href = `mailto:${site.email}`;
  });

  // Bio — hero gets the short bio, about section gets the full aboutBio
  document.querySelectorAll('[data-site-bio]').forEach((el) => {
    const isAbout = el.closest('#about');
    el.textContent = isAbout && site.aboutBio ? site.aboutBio : site.bio;
  });

  // Headshot
  const headshotEl = document.querySelector('[data-site-headshot]');
  if (headshotEl) {
    if (site.headshot) {
      headshotEl.src = site.headshot;
      headshotEl.alt = site.name;
    } else {
      headshotEl.closest('.about-photo-wrap')?.querySelector('.about-photo-placeholder')?.removeAttribute('hidden');
      headshotEl.remove();
    }
  }

  // Social links
  const socialMap = {
    '[data-social-instagram]': site.social.instagram,
    '[data-social-youtube]':   site.social.youtube,
    '[data-social-vimeo]':     site.social.vimeo,
  };

  Object.entries(socialMap).forEach(([selector, url]) => {
    const el = document.querySelector(selector);
    if (el) el.href = url || '#';
  });

  // Hero name — wrap each word for stagger animation
  const heroNameEl = document.querySelector('.hero-name');
  if (heroNameEl) {
    heroNameEl.innerHTML = site.name
      .split(' ')
      .map((w) => `<span class="word">${w}</span>`)
      .join(' ');
  }

  // Copyright year
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}

// ─── Back to top ─────────────────────────────────────────────────────────────

function initBackToTop() {
  document.querySelector('.footer-back-top')?.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ─── Boot ─────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  populateContent();
  initNav();
  initCursor();
  const lenis = initScroll();
  initGallery();
  initSectionNav(lenis);
  initScrollAnimations();
  animateHero();
  initBackToTop();
});
