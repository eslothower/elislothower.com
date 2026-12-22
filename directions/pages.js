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
