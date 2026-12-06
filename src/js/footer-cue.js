// Footer animation when reaching final card / bumping bottom scroll barrier
export function initFooterCue() {
  const footer = document.querySelector('.footer');
  const last = [...document.querySelectorAll('body > main')].pop();
  if (!footer || !last || !('IntersectionObserver' in window)) return;

  new IntersectionObserver(([entry]) => {
    footer.classList.toggle('at-end', entry.intersectionRatio >= 0.6);
  }, { threshold: [0, 0.6, 1] }).observe(last);
}
