// Builds the seasonal concert card from src/data/concert.js.
// Edit the data file each season — this file only controls the markup.
import { concert } from '../data/concert.js';

const MOBILE_QUERY = '(max-width: 450px)'; // matches the site's mobile breakpoint in styles.css

// "poster" layout picks the image by screen SHAPE, not width, so the art always fills as much as it can:
const SPREAD_QUERIES = {
  mobile: '(max-aspect-ratio: 13/20)', // tall and narrow (phones)            -> 9:16 image
  portrait: '(max-aspect-ratio: 6/5)', // portrait tablets, tall windows      -> 4:5 image
  // anything wider                                                          -> banner (16:9)
};
const LAYOUTS = ['side', 'banner', 'poster'];

export function renderConcert() {
  const slot = document.getElementById('concert');
  if (!slot) return;

  if (!isShowing(concert)) {
    slot.remove();
    return;
  }

  const layout = LAYOUTS.includes(concert.layout) ? concert.layout : 'side';
  slot.className = `container concert-card concert-card--${layout}`;
  applyColors(slot, concert.colors);
  slot.replaceChildren(...(layout === 'poster' ? buildSpread(concert) : [buildCard(concert)]));
  slot.hidden = false;

  if (concert.showInNav) addNavLinks();
  if (concert.showOnLanding) addLandingLink(concert.title);
}

// --- visibility -----------------------------------------------------------

function isShowing(c) {
  if (!c || !c.active) return false;
  if (c.hideAfterLastDate && c.dates?.length) {
    const last = c.dates.map((d) => parseDate(d.date)).sort((a, b) => b - a)[0];
    if (last < startOfToday()) return false;
  }
  return true;
}

// "2026-12-12" -> local-time Date (avoids the off-by-one-day you get from new Date("2026-12-12"))
function parseDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function startOfToday() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

// --- card -----------------------------------------------------------------

function buildCard(c) {
  const inner = el('div', 'concert-card__inner');

  const poster = buildPoster(c);
  if (poster) inner.append(poster);

  const info = el('div', 'concert-card__info');
  info.append(el('p', 'concert-card__eyebrow figtree-semibold', 'In Concert'));
  info.append(el('h2', 'concert-card__title ibm-serif', c.title));
  if (c.subtitle) info.append(el('p', 'concert-card__subtitle ibm-serif', c.subtitle));
  if (c.description) info.append(el('p', 'concert-card__description figtree-sub', c.description));

  const list = el('ul', 'concert-card__dates');
  c.dates.forEach((d) => list.append(buildDate(d)));
  info.append(list);

  inner.append(info);
  return inner;
}

function buildPoster(c) {
  const p = c.poster || {};
  const large = c.layout === 'banner' ? (p.banner || p.portrait) : (p.portrait || p.banner);
  const small = p.mobile || p.portrait || large;
  if (!large && !small) return null;

  const picture = el('picture', 'concert-card__poster');
  if (small && small !== large) {
    const source = document.createElement('source');
    source.media = MOBILE_QUERY;
    source.srcset = small;
    picture.append(source);
  }
  const img = document.createElement('img');
  img.src = large || small;
  img.alt = p.alt || `${c.title} poster`;
  img.loading = 'lazy';
  img.decoding = 'async';
  picture.append(img);
  return picture;
}

function buildDate(d) {
  const date = parseDate(d.date);
  const li = el('li', 'concert-date');
  if (date < startOfToday()) li.classList.add('is-past');

  const cal = el('div', 'concert-date__cal');
  cal.append(
    el('span', 'concert-date__month figtree-semibold', fmt(date, { month: 'short' })),
    el('span', 'concert-date__day ibm-serif', String(date.getDate())),
    el('span', 'concert-date__weekday figtree-semibold', fmt(date, { weekday: 'short' })),
  );

  const details = el('div', 'concert-date__details');
  if (d.time) details.append(el('span', 'concert-date__time figtree-semibold', d.time));
  if (d.venue) details.append(el('span', 'concert-date__venue ibm-serif', d.venue));
  if (d.address) {
    const map = el('a', 'concert-date__address figtree-sub', d.address);
    map.href = mapsUrl(d);
    map.target = '_blank';
    map.rel = 'noopener';
    details.append(map);
  }

  li.append(cal, details);

  if (d.link) {
    const btn = el('a', 'concert-date__link figtree-semibold', d.linkLabel || 'Details');
    btn.href = d.link;
    btn.target = '_blank';
    btn.rel = 'noopener';
    li.append(btn);
  }
  return li;
}

// --- "poster" layout: the poster fills the card, each printed date is clickable ---

function buildSpread(c) {
  const p = c.poster || {};
  const images = {
    banner: p.banner || p.portrait || p.mobile,
    portrait: p.portrait || p.banner || p.mobile,
    mobile: p.mobile || p.portrait || p.banner,
  };

  // blurred copy of the poster fills whatever the poster's shape doesn't cover
  const backdrop = el('div', 'concert-spread__backdrop');

  const frame = el('div', 'concert-spread__frame');
  const picture = el('picture', 'concert-spread__poster');
  for (const variant of ['mobile', 'portrait']) {
    const source = document.createElement('source');
    source.media = SPREAD_QUERIES[variant];
    source.srcset = images[variant];
    picture.append(source);
  }
  const img = document.createElement('img');
  img.src = images.banner;
  img.alt = p.alt || `${c.title} poster`;
  img.decoding = 'async';
  picture.append(img);

  const spots = el('div', 'concert-spread__spots');
  frame.append(picture, spots);

  // which image is showing right now (same rules as the <source> media queries above)
  const currentVariant = () =>
    window.matchMedia(SPREAD_QUERIES.mobile).matches ? 'mobile'
    : window.matchMedia(SPREAD_QUERIES.portrait).matches ? 'portrait'
    : 'banner';

  // runs on first load and again whenever the browser swaps to a different image (resize/rotate)
  const sync = () => {
    if (!img.naturalWidth) return;
    frame.style.setProperty('--poster-ratio', `${img.naturalWidth} / ${img.naturalHeight}`);
    backdrop.style.backgroundImage = `url("${img.currentSrc || img.src}")`;
    const boxes = c.hotspots?.[currentVariant()] || [];
    spots.replaceChildren(...c.dates.map((d, i) => boxes[i] && buildSpot(d, boxes[i])).filter(Boolean));
  };
  img.addEventListener('load', sync);
  if (img.complete) sync();

  return [backdrop, frame];
}

function buildSpot(d, box) {
  const date = parseDate(d.date);
  const when = fmt(date, { weekday: 'long', month: 'long', day: 'numeric' });
  const hasLink = Boolean(d.link);
  const href = hasLink ? d.link : mapsUrl(d);
  const label = hasLink ? (d.linkLabel || 'Details') : 'Directions';

  const a = el('a', 'concert-spot');
  if (date < startOfToday()) a.classList.add('is-past');
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener';
  a.style.left = `${box.x}%`;
  a.style.top = `${box.y}%`;
  a.style.width = `${box.w}%`;
  a.style.height = `${box.h}%`;
  a.setAttribute('aria-label', `${when}, ${d.time || ''} at ${d.venue || ''}: ${label}`.replace(/\s+/g, ' '));
  return a;
}

function mapsUrl(d) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${d.venue || ''} ${d.address || ''}`.trim())}`;
}

// --- nav + landing links --------------------------------------------------

function addNavLinks() {
  const menus = [
    document.querySelector('.navbar-desktop-container[role="group"]'),
    document.getElementById('navbar-mobile-pop-up-contents'),
  ];
  menus.forEach((menu) => {
    if (!menu) return;
    const li = document.createElement('li');
    const a = el('a', 'ui-icon', 'CONCERT');
    a.href = '#concert';
    li.append(a);
    const about = menu.querySelector('a[href="#mission"]')?.parentElement;
    menu.insertBefore(li, about || null);
  });
}

function addLandingLink(title) {
  const landing = document.getElementById('landing');
  if (!landing) return;

  const wrap = el('div', 'border');
  wrap.id = 'concert-heading-border';
  const heading = el('h2', 'text-lily ibm-serif');
  heading.id = 'in-concert-heading';
  heading.append('In Concert:   ');
  const link = el('a', 'concertlink', title);
  link.id = 'concert-redirect';
  link.href = '#concert';
  link.style.fontSize = 'inherit';
  // the landing card toggles the background video on click — don't let this link do that
  link.addEventListener('click', (e) => e.stopPropagation());
  heading.append(link);
  wrap.append(heading);
  landing.append(document.createElement('br'), wrap);
}

// --- helpers --------------------------------------------------------------

function applyColors(node, colors = {}) {
  if (colors.background) {
    node.style.setProperty('--concert-bg', colors.background);
    // a light background makes the header/footer switch to dark text (see header-tone.js)
    if (isLightColor(colors.background)) node.dataset.tone = 'light';
  }
  if (colors.text) node.style.setProperty('--concert-text', colors.text);
  if (colors.accent) node.style.setProperty('--concert-accent', colors.accent);
}

// "#F0EAE3" -> true. Uses perceived brightness; anything clearly above the midpoint counts as light.
function isLightColor(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return false;
  const n = parseInt(m[1], 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.6;
}

function fmt(date, opts) {
  return new Intl.DateTimeFormat('en-US', opts).format(date);
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}
