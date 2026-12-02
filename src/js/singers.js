// "Our Singers" card, built from src/data/members.js.
// Edit the data file to change who appears — this file only controls the markup and behaviour.
//
//   Desktop / tablet (> 450px): roster of face bubbles + a spotlight that shows the
//                               hovered/clicked singer. Bubbles are ordered by voice part.
//   Phone (<= 450px):           one-singer-at-a-time Embla carousel with arrows, counter and dots,
//                               in the same order as members.js.
import { members } from '../data/members.js';

const HEADSHOT_DIR = '/assets/headshots/';
const MOBILE = window.matchMedia('(max-width: 450px)'); // keep in sync with styles.css / singers.css
const HOVER_DELAY = 100; // ms — avoids flicker when the mouse sweeps across several bubbles
const AUTOPLAY_DELAY = 10000;
const VOICE_ORDER = ['soprano', 'alto', 'tenor', 'bass'];

export function initSingers() {
  const list = members.filter((m) => m.active !== false);
  if (!list.length) return;

  renderRoster(document.getElementById('singers-roster'), list);
  renderSlides(document.querySelector('.embla__container'), list);
  setupCarousel(document.querySelector('.embla'), list.length);
}

// --- helpers ----------------------------------------------------------------

const photoSrc = (m) => HEADSHOT_DIR + m.photo;
const firstName = (m) => m.name.split(' ')[0];

function applyBrightness(img, m) {
  if (m.brightness) img.style.filter = `brightness(${m.brightness})`;
}

// "Bass/Baritone" -> "bass". A member's optional `section` field overrides the guess.
function voiceSection(m) {
  if (m.section) return m.section.toLowerCase();
  const p = m.part.toLowerCase();
  if (p.includes('soprano')) return 'soprano';
  if (p.includes('alto')) return 'alto';
  if (p.includes('tenor')) return 'tenor';
  return 'bass'; // bass, baritone, anything else
}

// Bubble order: pinned singers first, then Soprano -> Alto -> Tenor -> Bass.
// Stable sort, so ties keep their members.js order.
function bubbleOrder(list) {
  const rank = (m) => (m.pinned ? -1 : VOICE_ORDER.indexOf(voiceSection(m)));
  return [...list].sort((a, b) => rank(a) - rank(b));
}

function el(tag, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  return node;
}

// --- desktop: roster + spotlight -------------------------------------------------

function renderRoster(root, list) {
  if (!root) return;

  const faces = el('div', 'roster__faces');
  // roughly square grid: 9 singers -> 3 columns, 10-16 -> 4, ...
  faces.style.setProperty('--roster-cols', String(Math.ceil(Math.sqrt(list.length))));

  const spotlight = el('div', 'roster__spotlight'); // not <article>: Pico styles those as dark cards
  spotlight.setAttribute('aria-live', 'polite');
  spotlight.innerHTML = `
    <img class="roster__photo shadow" alt="">
    <div class="roster__text">
      <h2 class="roster__name ibm-serif text-green"></h2>
      <p class="roster__part ibm-serif text-green"></p>
      <p class="roster__bio figtree-sub text-green"></p>
    </div>`;

  const buttons = bubbleOrder(list).map((m) => {
    const btn = el('button', 'roster__face');
    btn.type = 'button';
    btn.dataset.id = m.id;
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label', `${m.name}, ${m.part}`);

    const img = el('img');
    img.src = photoSrc(m);
    img.alt = '';
    img.loading = 'lazy';
    applyBrightness(img, m);

    const label = el('span', 'roster__face-name figtree-sub text-green');
    label.textContent = firstName(m);

    btn.append(img, label);
    faces.append(btn);
    return btn;
  });

  let current = null;
  const show = (m) => {
    if (current === m) return;
    current = m;
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === m.id)));

    const photo = spotlight.querySelector('.roster__photo');
    photo.src = photoSrc(m);
    photo.alt = m.name;
    photo.style.filter = m.brightness ? `brightness(${m.brightness})` : '';
    spotlight.querySelector('.roster__name').textContent = m.name;
    spotlight.querySelector('.roster__part').textContent = m.part;
    spotlight.querySelector('.roster__bio').innerHTML = m.bio; // HTML allowed for links

    // replay the fade-in
    spotlight.classList.remove('is-swapping');
    void spotlight.offsetWidth;
    spotlight.classList.add('is-swapping');
  };

  // hover (with a small delay), click/tap, and keyboard focus all switch the spotlight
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
  show(list[0]); // first singer in members.js is featured by default
}

// --- phone: carousel slides --------------------------------------------------------

function renderSlides(container, list) {
  if (!container) return;

  const slides = list.map((m, i) => {
    const slide = el('div', 'embla__slide');
    slide.id = m.id;
    slide.setAttribute('aria-label', `${i + 1} of ${list.length}`);

    const img = el('img', 'shadow');
    img.src = photoSrc(m);
    img.alt = `${m.name}, ${m.part}`;
    img.loading = i === 0 ? 'eager' : 'lazy';
    applyBrightness(img, m);

    const text = el('div', 'desc slide-text');
    text.innerHTML = `
      <div class="desc-name ibm-serif text-green"></div>
      <div class="desc-part ibm-serif text-green" style="font-style: italic;"></div>
      <div class="desc-desc figtree-sub text-green"></div>`;
    text.querySelector('.desc-name').textContent = m.name;
    text.querySelector('.desc-part').textContent = m.part;
    text.querySelector('.desc-desc').innerHTML = m.bio; // HTML allowed for links

    slide.append(img, text);
    return slide;
  });

  container.replaceChildren(...slides);
}

// --- phone: Embla carousel (only runs while the screen is phone-sized) -------------

function setupCarousel(root, count) {
  if (!root || typeof EmblaCarousel === 'undefined') return;

  const viewport = root.querySelector('.embla__viewport');
  const prev = root.querySelector('.embla__button--prev');
  const next = root.querySelector('.embla__button--next');
  const counter = root.querySelector('.embla__counter');
  const dotsRoot = root.querySelector('.embla__dots');

  let embla = null;

  // any tap on the controls stops autoplay, same as swiping does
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
