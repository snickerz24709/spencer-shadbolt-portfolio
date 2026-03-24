import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initScroll() {
  const lenis = new Lenis({
    duration: 1.4,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    smoothWheel: true,
  });

  // Connect Lenis to GSAP ticker so ScrollTrigger stays in sync
  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  // Nav background on scroll
  const nav = document.querySelector('nav');
  lenis.on('scroll', ({ scroll }) => {
    nav?.classList.toggle('scrolled', scroll > 60);
  });

  return lenis;
}

export function initScrollAnimations() {
  // Generic fade-up elements
  const fadeEls = document.querySelectorAll('.fade-up');
  fadeEls.forEach((el) => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      onEnter: () => el.classList.add('is-visible'),
    });
  });

  // Work cards staggered reveal
  const cards = document.querySelectorAll('.work-card');
  const visibleCards = () => document.querySelectorAll('.work-card:not([data-hidden])');

  function staggerCards() {
    visibleCards().forEach((card, i) => {
      ScrollTrigger.create({
        trigger: card,
        start: 'top 90%',
        once: true,
        onEnter: () => {
          gsap.to(card, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: (i % 3) * 0.08,
            ease: 'power3.out',
          });
        },
      });
    });
  }

  staggerCards();

  return { staggerCards };
}
