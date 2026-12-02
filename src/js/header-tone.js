// Keeps the header and footer readable: while either one sits over a card marked
// data-tone="light" (in index.html), it gets the class "on-light" and switches to dark text.
// Every other card is treated as dark (light text). Colours live in styles.css ("HEADER / FOOTER TONE").

export function initHeaderTone() {
  const headers = [...document.querySelectorAll('.header')];
  const footer = document.querySelector('.footer');
  const cards = () => document.querySelectorAll('body > main');

  // which card is at this height on screen?
  const isLightAt = (y) => {
    for (const card of cards()) {
      const r = card.getBoundingClientRect();
      if (r.top <= y && r.bottom > y) return card.dataset.tone === 'light';
    }
    return false;
  };

  // Check at the height of what's actually drawn (the menu text / hamburger / footer icons),
  // not the middle of the header box — the text sits lower than the box's centre.
  const headerMarks = [
    ...document.querySelectorAll('header.navbar-desktop-container .ui-icon'), // desktop menu links
    document.getElementById('navbar-mobile'),                                 // phone hamburger
  ];
  const footerMarks = [...document.querySelectorAll('.footer .ui-icon')];

  // vertical centre of the first visible element in the list (hidden ones have zero height)
  const centreOf = (els, fallback) => {
    for (const node of els) {
      const r = node?.getBoundingClientRect();
      if (r && r.height) return r.top + r.height / 2;
    }
    return fallback;
  };

  const update = () => {
    const headerLight = isLightAt(centreOf(headerMarks, 42));
    const footerLight = isLightAt(centreOf(footerMarks, window.innerHeight - 30));
    headers.forEach((h) => h.classList.toggle('on-light', headerLight));
    footer?.classList.toggle('on-light', footerLight);
  };

  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; update(); });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
}
