// Soft snap between cards: when scrolling stops close to the top edge of a card,
// glide gently onto that card. Stop anywhere further away and the page stays put.

// --- settings -------------------------------------------------------------------
const SNAP_RANGE = 0.1;    // how close counts as "close": fraction of screen height (0.1 = 10%, ~90px on a 900px window)
const DURATION = 700;      // glide length in ms — higher is slower and softer
const SETTLE_MS = 150;     // older browsers only: how long scrolling must be quiet before snapping

// slow start, slow finish
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
// ---------------------------------------------------------------------------------

export function initCardSnap() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let gliding = false;
  let frame = 0;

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

    const step = (now) => {
      if (!gliding) return;
      const t = Math.min((now - t0) / DURATION, 1);
      // 'instant' so the site-wide `scroll-behavior: smooth` doesn't fight each frame
      window.scrollTo({ top: start + distance * ease(t), behavior: 'instant' });
      if (t < 1) frame = requestAnimationFrame(step);
      else gliding = false;
    };
    frame = requestAnimationFrame(step);
  };

  // nearest card top within range of where scrolling stopped, or null
  const snapTarget = () => {
    const y = window.scrollY;
    const range = window.innerHeight * SNAP_RANGE;
    let target = null;
    let best = Infinity;
    for (const card of document.querySelectorAll('body > main')) {
      const top = card.getBoundingClientRect().top + y;
      const d = Math.abs(top - y);
      if (d > 1 && d <= range && d < best) { best = d; target = top; }
    }
    return target;
  };

  const settle = () => {
    if (gliding) return; // our own glide also fires scroll events — ignore them
    const target = snapTarget();
    if (target !== null) glideTo(target);
  };

  // the visitor takes over: cancel any glide in progress
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach((type) =>
    window.addEventListener(type, stopGlide, { passive: true }));

  if ('onscrollend' in window) {
    // fires once scrolling (including trackpad/touch momentum) has fully finished
    window.addEventListener('scrollend', settle);
  } else {
    // fallback (older Safari): wait for scrolling to go quiet, never while a finger is down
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
