function wildflower() {
  portfolio.innerHTML = `
    <section class="hello">
      <div>
        <h1>Hi, I’m Eli<span>.</span></h1>
        <p>${work}</p>
        <p>${background}</p>
        ${contacts}
      </div>
      <img class="bloom" src="art/flower.webp" alt="" width="1122" height="1402">
      <button class="down" data-to="1">Some thoughts on AI</button>
    </section>
    <section class="admission">
      <h2>Personally, ${byHand}</h2>
      <div><p>${confession}</p><p>${change}</p><p>${team}</p></div>
    </section>
    <section class="wonder">
      <p>${systems}</p>
      ${questions.map(q => `<p>${q}</p>`).join('')}
    </section>
    <section class="ink">
      <p>${judgment}</p>
      <h2>Taste.</h2>
      <p>${prototypes}</p>
    </section>
    <section class="speculation">
      <p>${rethink}</p>
      <h2>What I keep coming back to, though, is where the <em>idea</em> came from in the first place.</h2>
      <p>${future}</p>
      <p>${ending}</p>
    </section>
    <footer>${contacts}${topLink}</footer>`;
  bindJumps();
}

function postcards(signal) {
  const cards = [
    ['Hi, I’m Eli.', `<p>${work}</p><p>${background}</p>${contacts}`, 'art/eli.webp', 'Me, in Peru!', 'Eli at Machu Picchu'],
    ['About writing code…', `<p>${byHand} ${confession}</p><p>${change}</p><p>${team}</p>`, 'art/coteach-team.jpg', 'The Coteach crew', 'The team around a table'],
    ['What I do all day', `<p>${systems}</p><p>${questions[0]} ${questions[1]}</p><p>${questions[2]}</p><p>Does this feature <em>really</em> require three stacked tab bars?</p>`, 'art/llama.jpeg', 'A few questions', 'A curious llama looking down into the camera'],
    ['Taste.', `<p>${judgment}</p><p>${prototypes}</p><p>${rethink}</p>`, 'art/throwing-clay.webp', 'Off the clock', 'A freshly thrown bowl on the wheel'],
    ['Ideas.', `<p>${ideas}</p><p>${future}</p><p>${ending}</p>${contacts}`, 'art/sunset-kayaking.webp', 'Sunday afternoon', 'Kayaking at sunset']
  ];
  let page = 0;
  portfolio.innerHTML = `<div class="stack">
      <article aria-live="polite"></article>
      <nav class="turn" aria-label="Turn pages">
        <button class="previous" aria-label="Previous page">←</button>
        <span></span><button class="next"></button>
      </nav>
    </div>`;
  const article = portfolio.querySelector('article');
  const previous = portfolio.querySelector('.previous');
  const next = portfolio.querySelector('.next');
  function turn(index) {
    page = index;
    const [title, copy, src, caption, alt] = cards[page];
    article.innerHTML = `<div class="letter"><h1>${title}</h1>${copy}</div>
      <figure><img src="${src}" alt="${alt}"><figcaption>${caption}</figcaption></figure>`;
    previous.disabled = page === 0;
    portfolio.querySelector('.turn span').textContent = (page+1) + ' / ' + cards.length;
    next.textContent = ['A note on AI →','What changed →','On taste →','On ideas →','Start over ↺'][page];
    window.scrollTo(0,0);
  }
  turn(0);
  previous.onclick = () => turn(page - 1);
  next.onclick = () => turn((page + 1) % cards.length);
  window.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') next.click();
    if (event.key === 'ArrowLeft') previous.click();
  }, {signal});
  let start;
  article.ontouchstart = event => { start = event.touches[0]; };
  article.ontouchend = event => {
    const end = event.changedTouches[0];
    const delta = end.clientX - start.clientX;
    if (Math.abs(delta) > Math.max(60, 2 * Math.abs(end.clientY - start.clientY))) {
      if (delta > 0) previous.click();
      else if (page < cards.length - 1) next.click();
    }
  };
}

function poster(signal) {
  portfolio.innerHTML = `
    <section class="cover">
      <h1>Hi, I’m Eli.</h1>
      <div class="print-grid">
        <div class="sun" aria-hidden="true"><div class="face"><i></i><i></i><b></b></div></div>
        <p>${work}</p>
        <div><p>${background}</p>${contacts}</div>
      </div>
      <button class="down" data-to="1">Me & AI</button>
    </section>
    <section class="black">
      <h2>${byHand}</h2>
      <div><p>${confession}</p><p>${change}</p><p>${team}</p></div>
    </section>
    <section class="pink">
      <p>${systems}</p>
      ${questions.map(q => `<h2>${q}</h2>`).join('')}
    </section>
    <section class="yellow">
      <p>${judgment}</p>
      <h2>Taste.</h2>
      <div><p>${prototypes}</p><p>${rethink}</p></div>
    </section>
    <section class="cover last">
      <h2>Ideas.</h2>
      <div><p>${ideas}</p><p>${future} ${ending}</p></div>
      ${contacts}${topLink}
    </section>`;
  bindJumps();
  const face = portfolio.querySelector('.face');
  if (!reducedMotion.matches) {
    window.addEventListener('pointermove', event => {
      const box = face.getBoundingClientRect();
      const angle = Math.atan2(event.clientY - box.y - box.height/2, event.clientX - box.x - box.width/2);
      face.style.translate = (Math.cos(angle) * 8) + '% ' + (Math.sin(angle) * 7) + '%';
    }, {signal});
  }
}
