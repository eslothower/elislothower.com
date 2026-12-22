const portfolio = document.querySelector('#portfolio');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const outbound = `<svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor"
  stroke-linecap="round" stroke-linejoin="round" stroke-width="1.55">
  <path d="M2.75 13.25 13 3M5 3h8v8"/>
</svg>`;
const contacts = `<nav class="contacts" aria-label="Get in touch">
  <a href="mailto:elislothower@gmail.com">Email${outbound}</a>
  <a href="https://www.linkedin.com/in/eli-slothower/">LinkedIn${outbound}</a>
  <a href="../assets/files/Eli_Slothower_Resume.pdf" target="_blank" rel="noopener">Résumé${outbound}</a>
</nav>`;
const coteach = '<a href="https://www.coteach.ai/">Coteach</a>';
const work = `I’m a software engineer at ${coteach}, where we build tools for teachers.`;
const background = 'I used to work on national security at Lockheed Martin Space. I studied computer science at Carnegie Mellon.';
const byHand = 'I don’t write a single line of code by hand anymore.';
const confession = 'In fact, I’ve lost a good amount of the programming ability I once had, which is a little sad considering how much time I spent acquiring it.';
const change = 'What’s interesting, though, is that I think I’m a significantly better software engineer today than I’ve ever been.';
const team = 'We use AI to write just about everything at Coteach. We’re shipping software at a pace I’ve never seen before, and honestly, I think the software itself is better, too.';
const questions = [
  'If a teacher edits a lesson they’ve already shared, who sees the changes?',
  'It matters quite a bit whether we’re sharing a link or making a copy. That distinction has to make as much sense to the person clicking “Share” as it does in the database.',
  'How much freedom do we give someone before we’ve just given them more work?'
];
const systems = 'I spend most of my time thinking about systems and architecture nowadays. A lot of that starts with fairly innocuous questions.';
const judgment = 'I think a surprisingly large part of my job nowadays comes down to something deeply human.';
const prototypes = 'AI can build ten wildly different versions of a feature. I still think it’s pretty horrible at knowing which one, if any, we ought to ship.';
const rethink = 'Of course, six months from now I may find that last bit incredibly naive. I’d be foolish to base my entire career on a running list of things AI happens to be bad at this week.';
const ideas = 'Personally, I think my ability to come up with ideas worth pursuing is going to earn my keep for quite a bit longer.';
const future = 'I keep wondering how many perfectly good ideas I’ve dismissed over the years because, almost subconsciously, I’d done the math on how long they’d take to build.';
const ending = 'I’d like to do that math again.';
const topLink = '<button class="back" data-to="0">Back to the top ↑</button>';

function bindJumps() {
  const sections = portfolio.querySelectorAll('section');
  portfolio.querySelectorAll('[data-to]').forEach(button => {
    button.onclick = () => sections[button.dataset.to].scrollIntoView({
      behavior: reducedMotion.matches ? 'instant' : 'smooth'
    });
  });
}

function orbit(signal) {
  const chapters = [
    ['Intro', `<h1>Hi, I’m Eli.</h1><p>${work}</p><p>${background}</p>${contacts}`],
    ['AI', `<h2>${byHand}</h2><p>${confession}</p><p>${change}</p><p>${team}</p>`],
    ['Systems', `<h2>So what do I do all day?</h2><p>${systems}</p><p>${questions[0]} ${questions[1]}</p><p>${questions[2]}</p>`],
    ['Taste', `<p>${judgment}</p><h2>Taste.</h2><p>${prototypes}</p><p>${rethink}</p>`],
    ['Ideas', `<h2>Ideas.</h2><p>${ideas}</p><p>${future}</p><p>${ending}</p>${contacts}${topLink}`]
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
