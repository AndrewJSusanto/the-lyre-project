// Seasonal concert card, landing link and nav link, built from src/data/concert.js.
import { concert } from '../data/concert.js';

const MOBILE_QUERY = '(max-width: 450px)';

// "poster" layout picks its image by screen shape; anything wider than these uses the banner
const SPREAD_QUERIES = {
  mobile: '(max-aspect-ratio: 13/20)',
  portrait: '(max-aspect-ratio: 6/5)',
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
  if (concert.showOnLanding) addLandingLink(concert);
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

// local time; new Date("2026-12-12") would be UTC and can land on the previous day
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

// --- "poster" layout --------------------------------------------------------

function buildSpread(c) {
  const p = c.poster || {};
  const images = {
    banner: p.banner || p.portrait || p.mobile,
    portrait: p.portrait || p.banner || p.mobile,
    mobile: p.mobile || p.portrait || p.banner,
  };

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

  const currentVariant = () =>
    window.matchMedia(SPREAD_QUERIES.mobile).matches ? 'mobile'
    : window.matchMedia(SPREAD_QUERIES.portrait).matches ? 'portrait'
    : 'banner';

  // re-runs whenever the browser swaps to a different <source> (resize/rotate)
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

// a date on the poster: spotlight on hover, with map-pin and Facebook icons beside it
function buildSpot(d, box) {
  const date = parseDate(d.date);
  const when = fmt(date, { weekday: 'long', month: 'long', day: 'numeric' });

  const spot = el('div', 'concert-spot');
  if (date < startOfToday()) spot.classList.add('is-past');
  spot.style.left = `${box.x}%`;
  spot.style.top = `${box.y}%`;
  spot.style.width = `${box.w}%`;
  spot.style.height = `${box.h}%`;

  const actions = el('div', 'concert-spot__actions');
  actions.append(iconLink('maps', mapsUrl(d), `Directions to ${d.venue || 'the venue'} (${when})`));
  if (d.link) actions.append(iconLink('facebook', d.link, `Facebook event for ${when}`));
  spot.append(actions);
  return spot;
}

function iconLink(icon, href, label) {
  const a = el('a', `concert-spot__icon concert-spot__icon--${icon}`);
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener';
  a.setAttribute('aria-label', label);
  a.append(el('span', 'concert-spot__glyph')); // shape comes from the SVG in concert.css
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

function addLandingLink(c) {
  const title = c.title;
  const image = c.landingImage;
  const landing = document.getElementById('landing');
  if (!landing) return;

  const wrap = el('div', 'border');
  wrap.id = 'concert-heading-border';
  const heading = el('h2', 'text-lily ibm-serif');
  heading.id = 'in-concert-heading';
  heading.append(el('span', 'in-concert-label', 'In Concert Now:'), ' ');
  const link = el('a', 'concertlink', image ? null : title);
  link.id = 'concert-redirect';
  link.href = '#concert';
  if (image) {
    wrap.classList.add('has-title-art');
    const art = document.createElement('img');
    art.src = image;
    art.alt = title;
    art.className = 'concert-redirect__art';
    art.decoding = 'async';
    link.append(art);
  }
  // don't let the click reach the landing card's video toggle
  link.addEventListener('click', (e) => e.stopPropagation());
  heading.append(link);

  const tag = c.showSeasonOnLanding ? seasonTag(c) : '';
  if (tag) heading.append(' ', el('span', 'in-concert-season', tag));

  wrap.append(heading);
  (document.getElementById('landing-extras') || landing).append(wrap);
}

// --- helpers --------------------------------------------------------------

// "Christmas 2026"; year defaults to the first date's year
function seasonTag(c) {
  const year = c.year ?? (c.season && c.dates?.[0] ? parseDate(c.dates[0].date).getFullYear() : '');
  return [c.season, year].filter(Boolean).join(' ');
}

function applyColors(node, colors = {}) {
  if (colors.background) {
    node.style.setProperty('--concert-bg', colors.background);
    if (isLightColor(colors.background)) node.dataset.tone = 'light';
  }
  if (colors.text) node.style.setProperty('--concert-text', colors.text);
  if (colors.accent) node.style.setProperty('--concert-accent', colors.accent);
}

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
