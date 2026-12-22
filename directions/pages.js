const portfolio = document.querySelector('#portfolio');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const contacts = `<nav class="contacts" aria-label="Get in touch">
  <a href="mailto:elislothower@gmail.com">Email</a>
  <a href="https://www.linkedin.com/in/eli-slothower/">LinkedIn</a>
  <a href="../assets/files/Eli_Slothower_Resume.pdf" target="_blank" rel="noopener">Résumé</a>
</nav>`;
const coteach = '<a href="https://www.coteach.ai/">Coteach</a>';
const work = `I’m a software engineer at ${coteach}, where we build tools for teachers.`;
const background = 'I used to work on national security at Lockheed Martin Space. I studied computer science at Carnegie Mellon.';
const byHand = 'I don’t write a single line of code by hand anymore.';
const confession = 'In fact, I’ve lost a good amount of the programming ability I once had, which is a little sad considering how much time I spent acquiring it.';
const change = 'What’s interesting, though, is that I think I’m a significantly better software engineer today than I’ve ever been.';
const team = 'Pretty much everyone at Coteach is as excited about AI as I am. We ship an absurd amount of software now, and honestly, I think the software itself is better, too.';
const questions = [
  'Do we really need to migrate all of this data?',
  'Well, what would a teacher lose if we didn’t?',
  'How much freedom do we give someone before we’ve just given them more work?',
  'Does this feature <em>really</em> require three stacked tab bars?'
];
const systems = 'I spend an awful lot of time thinking about how a change in one little corner of the product is going to affect everything else. And once we ship it, I get to find out what I missed.';
const judgment = 'I think a surprisingly large part of my job nowadays comes down to something deeply human.';
const prototypes = 'AI could build ten wildly different versions of the same feature and, if I asked it to, spend days polishing all ten. What I think it’s still pretty horrible at is figuring out which one, if any, we should actually put in front of a teacher.';
const rethink = 'Of course, it’s entirely possible that six months from now I’ll look back at that statement and find it incredibly naive. I’ve made the mistake of underestimating AI enough times already.';
const ideas = 'What I keep coming back to, though, is where the idea came from in the first place.';
const teacher = 'Say a teacher spends her Sunday afternoon adapting a lesson for Monday. I have a million ideas about how we could make that go faster. I’m much more curious what she’d have done differently with the lesson if she’d had all the time in the world.';
const ending = 'I’d love to build whatever would’ve let her do <em>that</em>. And, ideally, give her Sunday back.';
const topLink = '<button class="back" data-to="0">Back to the top ↑</button>';

function bindJumps() {
  const sections = portfolio.querySelectorAll('section');
  portfolio.querySelectorAll('[data-to]').forEach(button => {
    button.onclick = () => sections[button.dataset.to].scrollIntoView({
      behavior: reducedMotion.matches ? 'instant' : 'smooth'
    });
  });
}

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
      <h2>${ideas.replace('idea ', '<em>idea</em> ')}</h2>
      <p>${teacher}</p>
      <p>${ending}</p>
    </section>
    <footer>${contacts}${topLink}</footer>`;
  bindJumps();
}

function orbit(signal) {
  const chapters = [
    ['Intro', `<h1>Hi, I’m Eli.</h1><p>${work}</p><p>${background}</p>${contacts}`],
    ['AI', `<h2>${byHand}</h2><p>${confession}</p><p>${change}</p><p>${team}</p>`],
    ['Systems', `<h2>So what do I do all day?</h2><p>${systems}</p><p>${questions[0]} ${questions[1]}</p><p>${questions[2]}</p>`],
    ['Taste', `<p>${judgment}</p><h2>Taste.</h2><p>${prototypes}</p><p>${rethink}</p>`],
    ['Ideas', `<h2>Ideas.</h2><p>${ideas}</p><p>${teacher}</p><p>${ending}</p>${contacts}${topLink}`]
  ];
  portfolio.innerHTML = `
    <canvas aria-hidden="true"></canvas>
    <nav class="index" aria-label="Chapters">${chapters.map(([label],i) =>
      `<button data-to="${i}">${label}</button>`).join('')}</nav>
    ${chapters.map(([,content],i) => `<section><div>${content}
      ${i === 0 ? '<button class="down" data-to="1">Read on</button>' : ''}
    </div></section>`).join('')}`;
  bindJumps();
  startSculpture(portfolio, signal, reducedMotion);
}

function postcards(signal) {
  const slides = 'art/';
  const cards = [
    ['Hi, I’m Eli.', `<p>${work}</p><p>${background}</p>${contacts}`, 'art/eli.webp', 'Me, in Peru!', 'Eli at Machu Picchu'],
    ['About writing code…', `<p>${byHand} ${confession}</p><p>${change}</p><p>${team}</p>`, 'art/coteach-team.jpg', 'The Coteach crew', 'The team around a table'],
    ['What I do all day', `<p>${systems}</p><p>${questions[0]} ${questions[1]}</p><p>${questions[2]}</p><p>${questions[3]}</p>`, slides+'llama.jpeg', 'A few questions', 'A curious llama looking down into the camera'],
    ['Taste.', `<p>${judgment}</p><p>${prototypes}</p><p>${rethink}</p>`, slides+'throwing-clay.webp', 'Off the clock', 'A freshly thrown bowl on the wheel'],
    ['Ideas.', `<p>${ideas}</p><p>${teacher}</p><p>${ending}</p>${contacts}`, slides+'sunset-kayaking.webp', 'Sunday afternoon', 'Kayaking at sunset']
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
      <div><p>${ideas}</p><p>${teacher} ${ending}</p></div>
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

function afterglow(signal) {
  portfolio.innerHTML = `
    <div class="landscape" aria-hidden="true"><div class="dusk"></div><div class="stars"></div></div>
    <section class="dawn">
      <h1>Hi, I’m <em>Eli.</em></h1>
      <p>${work} ${background}</p>
      ${contacts}
      <button class="down" data-to="1">On software & AI</button>
    </section>
    <section><h2>${byHand}</h2><p>${confession}</p><p>${change}</p></section>
    <section><p>${team}</p><h2>${systems}</h2></section>
    <section class="sky-questions">${questions.map(q=>`<p>${q}</p>`).join('')}</section>
    <section><p>${judgment}</p><h2><em>Taste.</em></h2><p>${prototypes}</p></section>
    <section><p>${rethink}</p><h2>${ideas.replace('idea ', '<em>idea</em> ')}</h2></section>
    <section><p>${teacher}</p><h2>${ending}</h2>${contacts}${topLink}</section>`;
  bindJumps();
  const landscape = portfolio.querySelector('.landscape');
  const stars = portfolio.querySelector('.stars');
  for (let i = 0; i < 160; i++) {
    const star = document.createElement('i');
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 65 + '%';
    star.style.animationDelay = -Math.random() * 5 + 's';
    stars.append(star);
  }
  function light() {
    const progress = Math.min(1, Math.max(0, scrollY / (portfolio.offsetHeight - innerHeight)));
    landscape.style.setProperty('--time', progress);
    landscape.style.setProperty('--shade', Math.min(1,progress * 7));
  }
  window.addEventListener('scroll', light, {signal, passive:true});
  window.addEventListener('resize', light, {signal});
  light();
}
