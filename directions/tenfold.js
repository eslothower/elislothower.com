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
      <div class="drawing" aria-hidden="true">
        <div class="diagram">
          <canvas></canvas>
          <div class="branches"><span>Share</span><span>Edit together</span><span>Send a copy</span></div>
        </div>
      </div>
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
          <h2>Ironically, I think I need just as much <em>context</em> as my agents do.</h2>
          <p>I talk to users a lot more now. Say a teacher wants to share a lesson. Would they be thrilled or horrified if a colleague could edit the original?<span class="sharing-options"> Do they want to edit together or send a copy?</span></p>
          <p>That answer changes how I’d store it in the database.</p>
          <p>Then there’s the politics of it all. What data will people trust us with a year from now? What will we legally be able to send to a model?</p>
        </section>
      </div>
    </div>
    <section class="engineering" aria-labelledby="engineering-title">
      <h2 id="engineering-title">I’m still an engineer, <em>after all.</em></h2>
      <dl>
        <div>
          <dt>${engineeringDrawing('stack')}Infrastructure</dt>
          <dd>What can I offload to Cloudflare? How much of our product breaks if we switch model providers tomorrow?</dd>
        </div>
        <div>
          <dt>${engineeringDrawing('windows')}Tools for both of us</dt>
          <dd>I want a live preview to see if I like a change. My agent needs one to catch the clipped div.</dd>
        </div>
        <div>
          <dt>${engineeringDrawing('review')}Best practices</dt>
          <dd>I’m rethinking when code review should start. Ideally before an agent writes a migration we didn’t need.</dd>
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

// Repeat the same line weight and ten contours as the initial.
function engineeringDrawing(shape) {
  const contours = Array.from({length: 10}, (_, i) => {
    if (shape === 'stack') {
      const y = 9 * Math.floor(i / 2) + 3 * i;
      return `<path transform="translate(0 ${y})" d="M18 48 Q10 44 18 40 L94 5 Q100 2 106 5 L182 40 Q190 44 182 48 L106 83 Q100 86 94 83 Z"/>`;
    }
    if (shape === 'windows') {
      const x = 9 + i * 8;
      const y = 5 + i * 6;
      return `<rect x="${x}" y="${y}" width="110" height="84" rx="7"/><path d="M${x} ${y + 16}h110"/>`;
    }
    if (i < 5) {
      const arc = 16 + 8 * i;
      return `<path d="M6 76 Q100 ${76 - 2*arc} 194 76 Q100 ${76 + 2*arc} 6 76 Z"/>`;
    }
    return `<circle cx="100" cy="76" r="${(10-i)*6}" fill="${i === 9 ? 'currentColor' : 'var(--wash)'}"/>`;
  });
  return `<svg aria-hidden="true" viewBox="0 0 200 152" fill="none" stroke="currentColor" stroke-width="1.6">${contours.join('')}</svg>`;
}

// Each of the ten strands follows the same four Bézier segments through three poses.
function poses(i) {
  const n = (i - 4.5) / 4.5;
  const row = i < 5 ? 120 : 380;
  const bend = (i % 5 - 2) * 26;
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
      42, 250,
      68, 250, 94, 250, 119, 250,
      245 + bend, 250, 204 + bend, row, 360, row,
      375, row, 393, row, 411, row,
      425, row, 443, row, 458, row
    ]
  ];
}

function drawThreads(signal) {
  const canvas = portfolio.querySelector('canvas');
  const drawing = portfolio.querySelector('.drawing');
  const branches = drawing.querySelector('.branches');
  const ctx = canvas.getContext('2d');
  const scenes = Array.from(portfolio.querySelectorAll('.story section'));
  const strands = Array.from({length: 10}, (_,i) => poses(i));
  const compact = matchMedia('(max-width: 760px)');
  let centers, frame, visible = true;
  function draw() {
    const y = scrollY + innerHeight/2;
    if (compact.matches) {
      const offset = Math.max(0, scenes[0].offsetHeight - drawing.clientHeight - 111 - scrollY);
      drawing.style.setProperty('--offset', offset + 'px');
    }
    const stage = y < centers[1] ? 0 : 1;
    const t = Math.max(0, Math.min(1, (y-centers[stage])/(centers[stage+1]-centers[stage])));
    const mix = reducedMotion.matches ? Math.round(t) : t*t*(3-2*t);
    ctx.clearRect(0,0,500,500);
    ctx.strokeStyle = ctx.fillStyle = getComputedStyle(canvas).color;
    ctx.lineCap = 'round';
    const fan = stage === 1 ? mix : 0;
    branches.style.opacity = Math.max(0, (fan - .85) / .15);
    ctx.lineWidth = 3.1;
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
        ctx.arc(points[24],points[25],8*fan,0,Math.PI*2);
        ctx.fill();
      }
    }
    if (fan) {
      ctx.beginPath();
      ctx.arc(24 + 18*fan, 250, 8*fan, 0, Math.PI*2);
      ctx.fill();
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
