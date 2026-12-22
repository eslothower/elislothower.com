const treatments = [
  ['Black on poppy', 'Give<br>teachers<br>their<br>Sundays<br>back.'],
  ['Ivory on forest green', 'Give teachers<br>their<br><em>Sundays</em><br>back.'],
  ['Ink on butter yellow', 'Give teachers<br>their Sundays<br>back.'],
  ['Blue on ice', 'Give teachers<br>their Sundays<br>back.'],
  ['Burgundy on blush', 'Give<br>teachers<br>their Sundays<br>back.'],
  ['Mint on black', 'Give teachers<br>their<br>Sundays<br>back.'],
  ['Plum on lilac', 'Give<br>teachers<br>their<br>Sundays<br>back.'],
  ['Ivory on cobalt', 'Give teachers<br>their <em>Sundays</em><br>back.'],
  ['Scarlet on cream', 'Give teachers<br>their Sundays<br>back.'],
  ['Yellow on navy', 'Give teachers<br>their Sundays<br>back.']
];

function specimenGallery() {
  return `<section class="gallery" aria-label="Ten ways to say Give teachers their Sundays back">
    <div class="stage">
      <header>
        <h2>Which one would you pick?</h2>
        <p>Choose one, or scroll to see mine.</p>
      </header>
      <div class="prints">
        ${treatments.map(([name, copy]) => `
          <button aria-label="${name}"><span class="print"><span>${copy}</span></span></button>
        `).join('')}
      </div>
      <button class="replay">Choose again</button>
    </div>
  </section>`;
}

function animateGallery(signal) {
  const gallery = portfolio.querySelector('.gallery');
  const stage = gallery.querySelector('.stage');
  const choices = gallery.querySelector('.prints');
  const buttons = Array.from(choices.children);
  const replay = gallery.querySelector('.replay');
  let selected = buttons[7];
  let frame;
  let start, distance;

  function moveTo(position) {
    window.scrollTo({
      top: start + distance * position,
      behavior: reducedMotion.matches ? 'instant' : 'smooth'
    });
  }

  function select(button) {
    selected.classList.remove('chosen');
    selected = button;
    selected.classList.add('chosen');
    stage.querySelector('header p').textContent = button === buttons[7]
      ? 'Choose one, or scroll to see mine.'
      : 'Choose another, or scroll to see yours.';
    measure();
  }

  // The button keeps its place in the grid. Resize its print so the type can
  // reflow to the viewport without stretching or changing the line breaks.
  function paint() {
    const progress = Math.max(0, Math.min(1, (scrollY - start) / distance));
    const t = Math.min(1, Math.max(0, (progress - .2) / .62));
    const zoom = reducedMotion.matches ? Math.round(t) : t*t*(3-2*t);
    const fade = reducedMotion.matches ? zoom : Math.min(1, progress * 4);
    stage.style.setProperty('--fade', fade);
    stage.style.setProperty('--zoom', zoom);
    const expanded = reducedMotion.matches ? zoom === 1 : progress > .23;
    if (choices.inert !== expanded) {
      const keepFocus = stage.contains(document.activeElement);
      choices.inert = expanded;
      replay.hidden = !expanded;
      if (keepFocus) (expanded ? replay : selected).focus({preventScroll:true});
    }
  }

  function measure() {
    const box = stage.getBoundingClientRect();
    const tile = selected.getBoundingClientRect();
    start = gallery.getBoundingClientRect().top + scrollY;
    distance = gallery.offsetHeight - stage.offsetHeight;
    stage.style.setProperty('--left', (box.left - tile.left)+'px');
    stage.style.setProperty('--top', (box.top - tile.top)+'px');
    stage.style.setProperty('--grow-x', (box.width - tile.width)+'px');
    stage.style.setProperty('--grow-y', (box.height - tile.height)+'px');
    paint();
  }

  buttons.forEach(button => {
    button.onclick = () => {
      select(button);
      moveTo(.92);
    };
  });
  replay.hidden = true;
  replay.onclick = () => moveTo(0);
  select(selected);
  const resize = new ResizeObserver(measure);
  resize.observe(portfolio);
  resize.observe(stage);
  resize.observe(choices);
  window.addEventListener('scroll', () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(paint);
  }, {signal, passive:true});
  reducedMotion.addEventListener('change', measure, {signal});
  signal.addEventListener('abort', () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
  });
}
