// When the visitor reaches the last card, add .at-end to the footer so its social icons
// play a short gold wave and a sparkle appears beside them (styles.css, "footer cue").
export function initFooterCue() {
  const footer = document.querySelector('.footer');
  const last = [...document.querySelectorAll('body > main')].pop();
  if (!footer || !last || !('IntersectionObserver' in window)) return;

  new IntersectionObserver(([entry]) => {
    footer.classList.toggle('at-end', entry.intersectionRatio >= 0.6);
  }, { threshold: [0, 0.6, 1] }).observe(last);
}
