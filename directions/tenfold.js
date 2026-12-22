function tenfold(signal) {
  portfolio.innerHTML = `
    <button class="theme-toggle" type="button" aria-label="Dark mode">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
           stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
        <path class="moon" d="M20.8 14.4A9.2 9.2 0 0 1 9.6 3.2a9.1 9.1 0 1 0 11.2 11.2Z"/>
        <g class="sun">
          <circle cx="12" cy="12" r="4.4"/>
          <path d="M12 1.8v2.4M12 19.8v2.4M1.8 12h2.4M19.8 12h2.4M4.8 4.8l1.7 1.7M17.5 17.5l1.7 1.7M4.8 19.2l1.7-1.7M17.5 6.5l1.7-1.7"/>
        </g>
      </svg>
    </button>
    <div class="thread">
      <div class="drawing"><canvas aria-hidden="true"></canvas></div>
      <div class="story">
        <section class="intro">
          <h1>Hi, I’m Eli<span>.</span></h1>
          <p>I’m a software engineer at ${coteach}. I help decide what we build and design the systems behind it.</p>
          <p>I studied computer science at Carnegie Mellon and worked on national security at Lockheed Martin Space.</p>
          ${contacts}
          <button class="down" data-to="1">Some thoughts on AI</button>
        </section>
        <section class="shift">
          <p>These days, AI writes all of my code. ${confession}</p>
          <h2>What’s interesting, though, is that I think I’m a significantly <em>better</em> software engineer today than I’ve ever been.</h2>
          <p>Pretty much everyone at Coteach works this way. We’re shipping software at a pace I’ve never seen before, and honestly, I think the software itself is better, too.</p>
        </section>
        <section class="context">
          <p>I spend an absurd amount of time thinking about what context to give my agents.</p>
          <h2>Ironically, half the time <em>I’m the one who needs more context.</em></h2>
          <p>I spend a lot more time talking to users nowadays. Two teachers can ask for the exact same “Share” button. One wants to plan a lesson with a colleague. The other would be horrified to open tomorrow’s lesson and find someone else’s edits in it.</p>
          <p>That conversation changes how I’d store a lesson in the database.</p>
          <p>I’m also trying to get a sense of where public opinion and politics are headed. What data will people trust an AI with a year from now? What will we be allowed to do with it?</p>
        </section>
      </div>
    </div>
    <section class="engineering" aria-labelledby="engineering-title">
      <h2 id="engineering-title">I’m still an engineer, <em>after all.</em></h2>
      <dl>
        <div>
          <dt>Infrastructure</dt>
          <dd>What does Cloudflare offer today that I would’ve built myself a year ago? And given how quickly models are improving, how do I design a system that lets us switch providers without rewriting half the product?</dd>
        </div>
        <div>
          <dt>Tools for me and my agents</dt>
          <dd>I want a live preview so I can tell whether I like a change. I want my agent to have a browser so it can catch the clipped div before I see it. Does the latest model still need an elaborate feedback loop to do that?</dd>
        </div>
        <div>
          <dt>Best practices</dt>
          <dd>I keep rethinking what a good code review looks like when we’re shipping this quickly. I’m happy to have an agent check a migration. I still want to talk through whether we need to migrate that data in the first place.</dd>
        </div>
      </dl>
    </section>
    ${draftGallery()}
    <section class="taste">
      <p>The funny thing is, Wildflower was my favorite. I wanted to keep the way the page changed as I scrolled through it. The flower itself was the first thing I wanted to get rid of.</p>
      <h2>Taste.</h2>
      <p>Figuring out what’s worth keeping, what’s bothering me, and, more importantly, <em>why</em> it’s bothering me is a surprisingly large part of my job these days. I still think AI is pretty horrible at it.</p>
    </section>
    <section class="idea">
      <p>${rethink}</p>
      <h2>So what happens when AI develops <em>good taste?</em></h2>
      <p>${ideas}</p>
    </section>
    <section class="future">
      <p>${future}</p>
      <h2>${ending}</h2>
    </section>
    <footer>${contacts}${topLink}</footer>`;
  bindJumps();
  const redraw = drawThreads(signal);
  setupTheme(signal, redraw);
  setupReviews();
}

function setupTheme(signal, redraw) {
  const control = portfolio.querySelector('.theme-toggle');
  const system = matchMedia('(prefers-color-scheme: dark)');
  const key = 'tenfold-theme';
  let preference;
  try {
    preference = localStorage.getItem(key);
  } catch {
    // A blocked storage policy still allows a session-only toggle.
  }
  function apply() {
    const dark = preference ? preference === 'dark' : system.matches;
    portfolio.dataset.theme = dark ? 'dark' : 'light';
    control.setAttribute('aria-pressed', String(dark));
    control.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    redraw();
  }
  control.onclick = () => {
    preference = portfolio.dataset.theme === 'dark' ? 'light' : 'dark';
    apply();
    try {
      localStorage.setItem(key, preference);
    } catch {
      // The choice is already applied to the page.
    }
  };
  system.addEventListener('change', apply, {signal});
  signal.addEventListener('abort', () => delete portfolio.dataset.theme);
  apply();
}

// Each of the ten strands follows the same four Bézier segments through three poses.
function poses(i) {
  const n = (i - 4.5) / 4.5;
  const row = 250 + 166*n;
  return [
    [
      29, 321 + 26*n,
      90, 203 + 70*n, 361 + 33*n, 336 + 2*n, 406 + 43*n, 157 + 40*n,
      451 + 53*n, -22 + 78*n, 101 + 68*n, 108 - 32*n, 92 + 44*n, 261 + 34*n,
      83 + 20*n, 414 + 100*n, 259 + 76*n, 462 - 48*n, 365 + 34*n, 370 - 28*n,
      409 + 16*n, 332 - 20*n, 443, 300 + 26*n, 474, 270 + 24*n
    ],
    [
      24, 250,
      88, 250, 105, 120 + 90*n, 165, 120 + 90*n,
      242, 120 + 90*n, 247, 380 - 90*n, 306, 380 - 90*n,
      372, 380 - 90*n, 342, 155 + 95*n, 403, 155 + 95*n,
      450, 155 + 95*n, 436, 250, 476, 250
    ],
    [
      24, 250,
      52, 250, 72, 250, 98, 250,
      203, 250, 184, row, 299, row,
      335, row, 345, row, 395, row,
      420, row, 451, row, 474, row
    ]
  ];
}

function drawThreads(signal) {
  const canvas = portfolio.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const scenes = Array.from(portfolio.querySelectorAll('.story section'));
  const strands = Array.from({length: 10}, (_,i) => poses(i));
  const compact = matchMedia('(max-width: 760px)');
  let centers, frame, visible = true;
  function draw() {
    const y = scrollY + innerHeight/2;
    if (compact.matches) {
      const offset = Math.max(0, scenes[0].offsetHeight - canvas.parentElement.clientHeight - 111 - scrollY);
      canvas.parentElement.style.setProperty('--offset', offset + 'px');
    }
    const stage = y < centers[1] ? 0 : 1;
    const t = Math.max(0, Math.min(1, (y-centers[stage])/(centers[stage+1]-centers[stage])));
    const mix = reducedMotion.matches ? Math.round(t) : t*t*(3-2*t);
    ctx.clearRect(0,0,500,500);
    ctx.strokeStyle = ctx.fillStyle = getComputedStyle(canvas).color;
    ctx.lineCap = 'round';
    const fan = stage === 1 ? mix : 0;
    ctx.lineWidth = 3.1 - fan;
    for (const strand of strands) {
      const points = strand[stage].map((v,i) => v + (strand[stage+1][i]-v)*mix);
      ctx.beginPath();
      ctx.moveTo(points[0], points[1]);
      for (let i = 2; i < points.length; i += 6) {
        ctx.bezierCurveTo(...points.slice(i, i+6));
      }
      ctx.stroke();
      if (fan) {
        ctx.beginPath();
        ctx.arc(points[24],points[25],6*fan,0,Math.PI*2);
        ctx.fill();
      }
    }
  }
  function position() {
    if (visible) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    }
  }
  function measure() {
    const size = Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 3));
    canvas.width = canvas.height = size;
    ctx.setTransform(size/500,0,0,size/500,0,0);
    centers = scenes.map(scene => scene.getBoundingClientRect().top + scrollY + scene.offsetHeight/2);
    if (compact.matches) centers[0] = innerHeight/2;
    draw();
  }
  const resize = new ResizeObserver(measure);
  resize.observe(portfolio.querySelector('.story'));
  resize.observe(canvas);
  const intersection = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    position();
  });
  intersection.observe(canvas);
  window.addEventListener('scroll', position, {signal, passive:true});
  reducedMotion.addEventListener('change', position, {signal});
  signal.addEventListener('abort', () => {
    cancelAnimationFrame(frame);
    intersection.disconnect();
    resize.disconnect();
  });
  measure();
  return draw;
}
