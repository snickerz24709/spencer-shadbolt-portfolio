import { gsap } from 'gsap';
import { categories } from '../data/portfolio.js';

const NAV_H     = 72; // matches --nav-h in CSS
const SUBNAV_H  = 52; // height of the section nav bar

// ─── Build HTML ───────────────────────────────────────────────────────────────

function buildNav() {
  const nav = document.createElement('div');
  nav.className = 'section-nav';
  nav.setAttribute('role', 'navigation');
  nav.setAttribute('aria-label', 'Portfolio sections');

  nav.innerHTML = `
    <div class="section-nav-inner">
      ${categories.map((cat, i) => `
        <button class="section-nav-btn${i === 0 ? ' active' : ''}"
                data-target="cat-${cat.id}"
                type="button">
          ${cat.title}
        </button>`).join('')}
      <div class="section-nav-indicator" aria-hidden="true"></div>
    </div>`;

  return nav;
}

// ─── Indicator position ───────────────────────────────────────────────────────

function moveIndicator(indicator, btn) {
  indicator.style.left  = `${btn.offsetLeft}px`;
  indicator.style.width = `${btn.offsetWidth}px`;
}

// ─── Transition animation ─────────────────────────────────────────────────────

let isTransitioning = false;

function transitionToSection(target, lenis) {
  if (isTransitioning) return;
  isTransitioning = true;

  const sections = document.querySelectorAll('.category-section');
  const targetCards = target.querySelectorAll('.work-card');
  const targetBanner = target.querySelector('.section-banner');

  // Timeline: fade out all sections → jump to target → reveal target
  const tl = gsap.timeline({
    onComplete: () => { isTransitioning = false; },
  });

  // 1. Fade out all sections quickly
  tl.to(sections, {
    opacity: 0,
    y: -30,
    duration: 0.35,
    ease: 'power2.in',
    stagger: 0,
  });

  // 2. Jump scroll to the target (instant, while content is invisible)
  tl.call(() => {
    const offset = NAV_H + SUBNAV_H + 16;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;

    if (lenis) {
      lenis.scrollTo(top, { immediate: true });
    } else {
      window.scrollTo({ top });
    }
  });

  // 3. Reset all sections to visible but keep target ready for reveal
  tl.set(sections, { opacity: 1, y: 0 });
  tl.set(target, { opacity: 1, y: 0 });

  // 4. Reveal target banner with a clip-path wipe
  if (targetBanner) {
    tl.fromTo(targetBanner,
      { clipPath: 'inset(0 100% 0 0)', opacity: 0.5 },
      { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.6, ease: 'power3.out' },
    );
  }

  // 5. Stagger-reveal target cards
  if (targetCards.length) {
    tl.fromTo(targetCards,
      { opacity: 0, y: 40, scale: 0.95 },
      {
        opacity: 1, y: 0, scale: 1,
        duration: 0.55,
        stagger: 0.07,
        ease: 'power3.out',
      },
      targetBanner ? '-=0.3' : '+=0',
    );
  }
}

// ─── Init ─────────────────────────────────────────────────────────────────────

export function initSectionNav(lenis) {
  const rail = document.getElementById('section-nav-rail');
  if (!rail) return;

  const nav = buildNav();
  rail.appendChild(nav);

  const buttons   = nav.querySelectorAll('.section-nav-btn');
  const indicator = nav.querySelector('.section-nav-indicator');

  // Set indicator on the initially active button after fonts have rendered
  requestAnimationFrame(() => {
    const firstBtn = nav.querySelector('.section-nav-btn.active');
    if (firstBtn) moveIndicator(indicator, firstBtn);
  });

  // ─── Click → animated transition ─────────────────────────────────────────
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Skip if already active
      if (btn.classList.contains('active')) return;

      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      moveIndicator(indicator, btn);

      const target = document.getElementById(btn.dataset.target);
      if (!target) return;

      transitionToSection(target, lenis);
    });
  });

  // ─── Scroll-spy via IntersectionObserver ──────────────────────────────────
  const sections = document.querySelectorAll('.category-section');

  const observer = new IntersectionObserver(entries => {
    // Don't update during animated transitions
    if (isTransitioning) return;

    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      buttons.forEach(btn => {
        const isActive = btn.dataset.target === id;
        btn.classList.toggle('active', isActive);
        if (isActive) moveIndicator(indicator, btn);
      });
    });
  }, {
    // Trigger when the top of a section crosses just below both navbars
    rootMargin: `-${NAV_H + SUBNAV_H + 1}px 0px -55% 0px`,
    threshold: 0,
  });

  sections.forEach(s => observer.observe(s));

  // ─── Reposition indicator on resize ──────────────────────────────────────
  window.addEventListener('resize', () => {
    const active = nav.querySelector('.section-nav-btn.active');
    if (active) moveIndicator(indicator, active);
  });
}
