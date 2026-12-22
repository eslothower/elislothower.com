// The layouts come from the first exploration (2655335), with shared portfolio copy.
const drafts = {
  wildflower: { render: wildflower, target: '.bloom' },
  orbit: { render: orbit, target: 'canvas' },
  postcards: { render: postcards, target: '.turn .next' },
  poster: { render: poster, target: '.cover h1' }
};
const design = location.hash.slice(1) || 'wildflower';
const draft = drafts[design];
portfolio.className = design;
draft.render(new AbortController().signal);

const target = portfolio.querySelector(draft.target);
const cross = document.querySelector('#cross');
function placeCross() {
  const rect = target.getBoundingClientRect();
  cross.style.left = rect.left + rect.width / 2 + 'px';
  cross.style.top = rect.top + rect.height / 2 + 'px';
  cross.style.width = rect.width + 'px';
  cross.style.height = rect.height + 'px';
}
new ResizeObserver(placeCross).observe(target);
window.addEventListener('resize', placeCross);
window.addEventListener('scroll', placeCross, {passive: true});
window.addEventListener('load', async () => {
  await document.fonts.ready;
  // Keep the marked detail in view even when the draft is shorter than a phone screen.
  const rect = target.getBoundingClientRect();
  if (rect.bottom > innerHeight) {
    window.scrollBy(0, Math.min(rect.top, rect.bottom - innerHeight + 32));
  }
  placeCross();
});
placeCross();
