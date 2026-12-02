// Adds .on-light to the header/footer while they're over a card with data-tone="light".

export function initHeaderTone() {
  const headers = [...document.querySelectorAll('.header')];
  const footer = document.querySelector('.footer');
  const cards = () => document.querySelectorAll('body > main');

  const isLightAt = (y) => {
    for (const card of cards()) {
      const r = card.getBoundingClientRect();
      if (r.top <= y && r.bottom > y) return card.dataset.tone === 'light';
    }
    return false;
  };

  // probe at the visible text/icons, which sit lower than the header box's centre
  const headerMarks = [
    ...document.querySelectorAll('header.navbar-desktop-container .ui-icon'),
    document.getElementById('navbar-mobile'),
  ];
  const footerMarks = [...document.querySelectorAll('.footer .ui-icon')];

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
