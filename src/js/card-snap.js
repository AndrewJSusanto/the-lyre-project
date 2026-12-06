// Smooth page movement:
//  - Soft snap: when scrolling stops near a card's top edge, glide onto it. It only snaps in the
//    direction the visitor was scrolling, never back to where they started.
//  - In-page links (header menu, "In Concert Now", etc.): a slower glide than the browser's.
// Any input (wheel, touch, pointer, key) cancels a glide in progress.
const SNAP_RANGE = 0.1;  // fraction of screen height
const DURATION = 700;    // ms, soft snap
const LINK_MS = { base: 550, perCard: 350, max: 2000 }; // in-page links: longer jumps take longer
const SETTLE_MS = 150;   // fallback for browsers without `scrollend`

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function initCardSnap() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let gliding = false;
  let frame = 0;
  let expectedY = NaN;      // where the glide last put the page
  let lastY = window.scrollY;
  let gestureStart = null;  // where the visitor's current scroll began

  // While gliding, turn off the page's `scroll-behavior: smooth` so each frame lands exactly
  // (otherwise the browser would smooth every step). Uses scrollTo(x, y) rather than
  // { behavior: 'instant' }, which older iPhone Safari rejects.
  const root = document.documentElement;
  const setSmooth = (on) => { root.style.scrollBehavior = on ? '' : 'auto'; };
  const jumpTo = (y) => window.scrollTo(0, y);

  const endGlide = () => {
    gliding = false;
    setSmooth(true);
  };

  const stopGlide = () => {
    if (!gliding) return;
    cancelAnimationFrame(frame);
    endGlide();
  };

  const glideTo = (target, duration = DURATION) => {
    if (reduceMotion.matches) {
      setSmooth(false);
      jumpTo(target);
      setSmooth(true);
      return;
    }
    const start = window.scrollY;
    const distance = target - start;
    const t0 = performance.now();
    gliding = true;
    expectedY = start;
    setSmooth(false);

    const step = (now) => {
      if (!gliding) return;
      // something else moved the page (scrollbar drag, keyboard, etc.): let it win
      if (Math.abs(window.scrollY - expectedY) > 2) { endGlide(); return; }
      const t = Math.min((now - t0) / duration, 1);
      expectedY = Math.round(start + distance * ease(t));
      jumpTo(expectedY);
      if (t < 1) frame = requestAnimationFrame(step);
      else endGlide();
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

  // in-page links glide instead of using the browser's (fast) smooth scroll.
  // Capture phase, so it also catches links that stop their click from bubbling.
  document.addEventListener('click', (e) => {
    const link = e.target.closest?.('a[href^="#"]');
    if (!link || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const id = decodeURIComponent(link.getAttribute('href').slice(1));
    const el = id && document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const maxY = document.documentElement.scrollHeight - window.innerHeight;
    const target = Math.min(Math.max(el.getBoundingClientRect().top + window.scrollY, 0), maxY);
    const cards = Math.abs(target - window.scrollY) / window.innerHeight;
    stopGlide();
    gestureStart = null;
    glideTo(target, Math.min(LINK_MS.base + LINK_MS.perCard * cards, LINK_MS.max));
    history.pushState(null, '', `#${id}`);
    // mouse/touch clicks: drop focus so the link doesn't keep Pico's focus box
    // (keyboard activation has detail 0 and keeps focus for tabbing)
    if (e.detail > 0) link.blur();
  }, true);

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
