// "Our Singers" card from src/data/members.js.
// Desktop/tablet: face bubbles + spotlight. Phone (<= 450px): Embla carousel.
// Both list singers pinned-first, then alphabetically.
import { members } from '../data/members.js';

const HEADSHOT_DIR = '/assets/headshots/';
const PLACEHOLDER = '/assets/logos/TLP-stamplogo-evergreen.png'; // until a headshot is added
const MOBILE = window.matchMedia('(max-width: 450px)');
const HOVER_DELAY = 100; // ms, avoids flicker when sweeping across bubbles
const AUTOPLAY_DELAY = 10000;

export function initSingers() {
  const list = members.filter((m) => m.active !== false);
  if (!list.length) return;

  renderRoster(document.getElementById('singers-roster'), list);
  renderSlides(document.querySelector('.embla__container'), displayOrder(list));
  setupCarousel(document.querySelector('.embla'), list.length);
}

// --- helpers ----------------------------------------------------------------

const bubbleName = (m) => m.label || m.name.split(' ')[0];

// gold sparkle beside a new member's name (singers.css). Each gets its own delay so they
// don't all twinkle together.
function markNew(node, m, i) {
  node.classList.toggle('is-new', Boolean(m.isNew));
  if (m.isNew) node.style.setProperty('--twinkle-delay', `${(i * 0.37) % 2.4}s`);
}

function setPhoto(img, m) {
  img.classList.remove('is-placeholder');
  img.style.filter = m.brightness ? `brightness(${m.brightness})` : '';
  img.onerror = () => {
    img.onerror = null;
    img.src = PLACEHOLDER;
    img.style.filter = '';
    img.classList.add('is-placeholder');
  };
  img.src = m.photo ? HEADSHOT_DIR + m.photo : PLACEHOLDER;
  if (!m.photo) img.classList.add('is-placeholder');
}

// bubbles and carousel: pinned first, then alphabetical by bubble name
function displayOrder(list) {
  return [...list].sort((a, b) =>
    (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || bubbleName(a).localeCompare(bubbleName(b)));
}

function el(tag, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  return node;
}

// --- desktop: roster + spotlight -------------------------------------------------

// Bubble rows that interlock like a bubble waffle: 3-4 centred rows alternating between k and
// k+1 bubbles (13 -> 4+5+4, 10 -> 3+4+3). When no such pattern fits (9, 12, 15), use equal
// rows nudged left/right instead (CSS: .roster__faces--staggered).
function waffleRows(n) {
  if (n <= 5) return { counts: [n], staggered: false };
  for (const rows of [3, 4]) {
    for (const startSmall of [true, false]) {
      const extra = startSmall ? Math.floor(rows / 2) : Math.ceil(rows / 2);
      const k = (n - extra) / rows;
      if (Number.isInteger(k) && k >= 2) {
        const counts = Array.from({ length: rows }, (_, r) => k + ((r % 2 === 1) === startSmall ? 1 : 0));
        return { counts, staggered: false };
      }
    }
  }
  const rows = n > 18 ? 4 : 3;
  const per = Math.ceil(n / rows);
  const counts = Array.from({ length: rows }, (_, r) => Math.min(per, n - r * per)).filter((c) => c > 0);
  return { counts, staggered: true };
}

function renderRoster(root, list) {
  if (!root) return;

  const faces = el('div', 'roster__faces');
  const { counts, staggered } = waffleRows(list.length);
  faces.classList.toggle('roster__faces--staggered', staggered);
  const rows = counts.map(() => el('div', 'roster__row'));
  faces.append(...rows);
  const rowOf = counts.flatMap((c, r) => Array(c).fill(r)); // bubble index -> row

  const spotlight = el('div', 'roster__spotlight'); // not <article>: Pico styles those as cards
  spotlight.setAttribute('aria-live', 'polite');
  spotlight.innerHTML = `
    <img class="roster__photo shadow" alt="" decoding="async">
    <div class="roster__text">
      <h2 class="roster__name ibm-serif text-green"></h2>
      <p class="roster__part ibm-serif text-green"></p>
      <p class="roster__bio figtree-sub text-green"></p>
    </div>`;

  const buttons = displayOrder(list).map((m, i) => {
    const btn = el('button', 'roster__face');
    btn.type = 'button';
    btn.dataset.id = m.id;
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label', `${m.name}, ${m.part}${m.isNew ? ', new this season' : ''}`);

    const img = el('img');
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
    setPhoto(img, m);

    const label = el('span', 'roster__face-name figtree-sub text-green');
    label.textContent = bubbleName(m);
    markNew(label, m, i);

    btn.append(img, label);
    return btn;
  });

  buttons.forEach((btn, i) => rows[rowOf[i]].append(btn));

  let current = null;
  const show = (m) => {
    if (current === m) return;
    current = m;
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === m.id)));

    const photo = spotlight.querySelector('.roster__photo');
    photo.alt = m.name;
    setPhoto(photo, m);
    const name = spotlight.querySelector('.roster__name');
    name.textContent = m.name;
    markNew(name, m, 0);
    spotlight.querySelector('.roster__part').textContent = m.part;
    spotlight.querySelector('.roster__bio').innerHTML = m.bio; // HTML allowed for links

    spotlight.classList.remove('is-swapping');
    void spotlight.offsetWidth;
    spotlight.classList.add('is-swapping');
  };

  let hoverTimer;
  buttons.forEach((btn) => {
    const m = list.find((x) => x.id === btn.dataset.id);
    btn.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse') return;
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(() => show(m), HOVER_DELAY);
    });
    btn.addEventListener('pointerleave', () => clearTimeout(hoverTimer));
    btn.addEventListener('click', () => { clearTimeout(hoverTimer); show(m); });
    btn.addEventListener('focus', () => show(m));
  });

  root.replaceChildren(faces, spotlight);
  show(list[0]);
}

// --- phone: carousel slides --------------------------------------------------------

function renderSlides(container, list) {
  if (!container) return;

  const slides = list.map((m, i) => {
    const slide = el('div', 'embla__slide');
    slide.id = m.id;
    slide.setAttribute('aria-label', `${i + 1} of ${list.length}`);

    const img = el('img', 'shadow');
    img.alt = `${m.name}, ${m.part}`;
    img.loading = i === 0 ? 'eager' : 'lazy';
    img.decoding = 'async';
    setPhoto(img, m);

    const text = el('div', 'desc slide-text');
    text.innerHTML = `
      <div class="desc-name ibm-serif text-green"></div>
      <div class="desc-part ibm-serif text-green" style="font-style: italic;"></div>
      <div class="desc-desc figtree-sub text-green"></div>`;
    text.querySelector('.desc-name').textContent = m.name;
    markNew(text.querySelector('.desc-name'), m, i);
    text.querySelector('.desc-part').textContent = m.part;
    text.querySelector('.desc-desc').innerHTML = m.bio; // HTML allowed for links

    slide.append(img, text);
    return slide;
  });

  container.replaceChildren(...slides);
}

// --- phone: Embla carousel, created/destroyed as the breakpoint changes -----------

function setupCarousel(root, count) {
  if (!root || typeof EmblaCarousel === 'undefined') return;

  const viewport = root.querySelector('.embla__viewport');
  const prev = root.querySelector('.embla__button--prev');
  const next = root.querySelector('.embla__button--next');
  const counter = root.querySelector('.embla__counter');
  const dotsRoot = root.querySelector('.embla__dots');

  let embla = null;

  const stopAutoplay = () => embla?.plugins()?.autoplay?.stop();

  const dots = Array.from({ length: count }, (_, i) => {
    const dot = el('button', 'embla__dot');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Go to singer ${i + 1}`);
    dot.addEventListener('click', () => { embla?.scrollTo(i); stopAutoplay(); });
    return dot;
  });
  dotsRoot?.replaceChildren(...dots);

  prev?.addEventListener('click', () => { embla?.scrollPrev(); stopAutoplay(); });
  next?.addEventListener('click', () => { embla?.scrollNext(); stopAutoplay(); });

  const sync = () => {
    const i = embla.selectedScrollSnap();
    dots.forEach((d, j) => d.classList.toggle('embla__dot--selected', j === i));
    if (counter) counter.textContent = `${i + 1} / ${count}`;
  };

  const start = () => {
    if (embla) return;
    const plugins = typeof EmblaCarouselAutoplay === 'function'
      ? [EmblaCarouselAutoplay({ delay: AUTOPLAY_DELAY, stopOnInteraction: true })]
      : [];
    embla = EmblaCarousel(viewport, { loop: true }, plugins);
    embla.on('select', sync).on('reInit', sync);
    sync();
  };

  const stop = () => {
    embla?.destroy();
    embla = null;
  };

  const update = () => (MOBILE.matches ? start() : stop());
  MOBILE.addEventListener('change', update);
  update();
}
