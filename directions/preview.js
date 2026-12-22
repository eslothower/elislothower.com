const versions = [
  { name: 'Wildflower', color: '#1433f5', render: wildflower },
  { name: 'Orbit', color: '#141416', render: orbit },
  { name: 'Postcards', color: '#ecd6ac', render: postcards },
  { name: 'Poster', color: '#ff4728', render: poster },
  { name: 'Afterglow', color: 'linear-gradient(#397cbb,#ffbc91)', render: afterglow }
];
const chooser = document.querySelector('#choices');
const picker = document.querySelector('#picker');
let current = 0;
let controller;

function toggleMenu(open) {
  chooser.hidden = !open;
  picker.setAttribute('aria-expanded', String(open));
  if (open) chooser.querySelector('[aria-current]').focus();
}

function switchPage() {
  const index = versions.findIndex(v => v.name.toLowerCase() === location.hash.slice(1));
  current = Math.max(0, index);
  const version = versions[current];
  controller?.abort();
  controller = new AbortController();
  document.title = 'Eli Slothower — ' + version.name;
  portfolio.className = version.name.toLowerCase();
  portfolio.replaceChildren();
  version.render(controller.signal);
  window.scrollTo(0, 0);
  portfolio.focus({ preventScroll: true });
  picker.innerHTML = `<span>${current + 1} / ${versions.length}</span>${version.name}`;
  chooser.innerHTML = versions.map((v, i) =>
    `<a href="#${v.name.toLowerCase()}" style="--sample:${v.color}" ${i === current ? 'aria-current="page"' : ''}>${v.name}</a>`
  ).join('');
  toggleMenu(false);
}

picker.onclick = () => toggleMenu(chooser.hidden);
document.querySelectorAll('[data-step]').forEach(button => {
  button.onclick = () => {
    const next = (current + Number(button.dataset.step) + versions.length) % versions.length;
    location.hash = versions[next].name.toLowerCase();
  };
});
document.addEventListener('click', event => {
  if (!event.target.closest('#picker')) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !chooser.hidden) {
    toggleMenu(false);
    picker.focus();
  }
  if (!event.metaKey && !event.ctrlKey && !event.altKey && /^[1-5]$/.test(event.key)) {
    location.hash = versions[Number(event.key) - 1].name.toLowerCase();
  }
});
history.scrollRestoration = 'manual';
window.addEventListener('hashchange', switchPage);
switchPage();
