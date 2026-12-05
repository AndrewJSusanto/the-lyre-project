// Soft snap: when scrolling stops near a card's top edge, glide onto it.
// It only snaps in the direction the visitor was scrolling (onto a card they're approaching or
// just overshot), never back to where they started, and any input cancels a glide in progress.
const SNAP_RANGE = 0.1; // fraction of screen height
const DURATION = 700;   // ms
const SETTLE_MS = 150;  // fallback for browsers without `scrollend`

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function initCardSnap() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let gliding = false;
  let frame = 0;
  let expectedY = NaN;      // where the glide last put the page
  let lastY = window.scrollY;
  let gestureStart = null;  // where the visitor's current scroll began

  const stopGlide = () => {
    if (!gliding) return;
    cancelAnimationFrame(frame);
    gliding = false;
  };

  const glideTo = (target) => {
    if (reduceMotion.matches) {
      window.scrollTo({ top: target, behavior: 'instant' });
      return;
    }
    const start = window.scrollY;
    const distance = target - start;
    const t0 = performance.now();
    gliding = true;
    expectedY = start;

    const step = (now) => {
      if (!gliding) return;
      // something else moved the page (scrollbar drag, keyboard, etc.): let it win
      if (Math.abs(window.scrollY - expectedY) > 2) { gliding = false; return; }
      const t = Math.min((now - t0) / DURATION, 1);
      expectedY = Math.round(start + distance * ease(t));
      // 'instant' so `scroll-behavior: smooth` doesn't fight each frame
      window.scrollTo({ top: expectedY, behavior: 'instant' });
      if (t < 1) frame = requestAnimationFrame(step);
      else gliding = false;
    };
    frame = requestAnimationFrame(step);
  };

  // nearest card top within range that lies beyond where the scroll began, in its direction
  const snapTarget = (start) => {
    const y = window.scrollY;
    const dir = Math.sign(y - start);
    if (!dir) return null;
    const range = window.innerHeight * SNAP_RANGE;
    let target = null;
    let best = Infinity;
    for (const card of document.querySelectorAll('body > main')) {
      const top = card.getBoundingClientRect().top + y;
      const d = Math.abs(top - y);
      const ahead = dir > 0 ? top > start + 1 : top < start - 1;
      if (ahead && d > 1 && d <= range && d < best) { best = d; target = top; }
    }
    return target;
  };

  const settle = () => {
    if (gliding) return;
    const start = gestureStart;
    gestureStart = null;
    if (start === null) return;
    const target = snapTarget(start);
    if (target !== null) glideTo(target);
  };

  window.addEventListener('scroll', () => {
    // a glide's own movement can still report in just after it was cancelled; only the
    // visitor's movement starts a new scroll gesture
    const ours = gliding || Math.abs(window.scrollY - expectedY) <= 1;
    if (!ours && gestureStart === null) gestureStart = lastY;
    lastY = window.scrollY;
  }, { passive: true });

  ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach((type) =>
    window.addEventListener(type, stopGlide, { passive: true }));

  if ('onscrollend' in window) {
    window.addEventListener('scrollend', settle);
  } else {
    // older Safari: wait for scrolling to go quiet, never while a finger is down
    let timer;
    let touching = false;
    const queue = () => {
      clearTimeout(timer);
      if (!touching && !gliding) timer = setTimeout(settle, SETTLE_MS);
    };
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('touchstart', () => { touching = true; clearTimeout(timer); }, { passive: true });
    window.addEventListener('touchend', () => { touching = false; queue(); }, { passive: true });
  }
}
