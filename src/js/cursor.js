export function initCursor() {
  // No custom cursor on touch devices
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const cursor = document.getElementById('cursor');
  if (!cursor) return;

  let mouseX = -100;
  let mouseY = -100;
  let curX = -100;
  let curY = -100;
  const speed = 0.12; // lower = more lag

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function tick() {
    curX = lerp(curX, mouseX, speed);
    curY = lerp(curY, mouseY, speed);
    cursor.style.left = `${curX}px`;
    cursor.style.top  = `${curY}px`;
    requestAnimationFrame(tick);
  }

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  document.addEventListener('mouseleave', () => cursor.classList.add('hidden'));
  document.addEventListener('mouseenter', () => cursor.classList.remove('hidden'));

  // Scale up on interactive elements
  const interactives = 'a, button, [role="button"], .work-card, .filter-btn, .nav-toggle';

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactives)) cursor.classList.add('hovering');
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactives)) cursor.classList.remove('hovering');
  });

  tick();
}
