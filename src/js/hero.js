import { gsap } from 'gsap';

export function animateHero() {
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

  // Eyebrow label
  tl.to('.hero-eyebrow', { opacity: 1, y: 0, duration: 0.8, delay: 0.2 });

  // Name words slide up
  tl.to('.hero-name .word', {
    opacity: 1,
    y: 0,
    duration: 1,
    stagger: 0.12,
  }, '-=0.4');

  // Tagline
  tl.to('.hero-tagline', { opacity: 1, y: 0, duration: 0.8 }, '-=0.5');

  // CTA + scroll indicator
  tl.to(['.hero-cta', '.hero-scroll'], {
    opacity: 1,
    duration: 0.8,
    stagger: 0.1,
  }, '-=0.4');
}
