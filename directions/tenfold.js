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
          <div class="outputs"><span>Spec<span class="suffix">ification</span></span><span>Implementation</span><span>Test suite</span></div>
          <div class="checks"><span>Who benefits?</span><span>What could break?</span><span>How do I verify it?</span></div>
        </div>
      </div>
      <div class="story">
        <section class="intro">
          <h1>Hi, I’m Eli<span>.</span></h1>
          <p>I’m a software engineer at ${coteach}. I help decide what we build and design the systems behind it.</p>
          <p>I studied computer science at Carnegie Mellon and worked on national security at Lockheed Martin Space.</p>
          ${contacts}
          <button class="down" data-to="1">On software engineering</button>
        </section>
        <section class="shift">
          <h2>I think AI has <em>raised the bar</em> for software engineers.</h2>
          <p>AI agents write all of my code and tests. The language I do most of my programming in nowadays is English. I don’t think we’ve fully appreciated what that means for just about anyone who’s ever wanted to build software.</p>
          <p>Ironically, the less code I write by hand, the more useful my computer science degree has become.</p>
        </section>
        <section class="context">
          <h2>The more I know, <em>the more I get out of my agents.</em></h2>
          <span class="diagram-description">Who benefits? What could break? How do I verify it?</span>
          <p>Understanding how a database handles concurrent writes changes what I ask an agent to test. Keeping up with new models and infrastructure often changes the architecture I’d choose in the first place.</p>
          <p>I’m constantly pushing my agents to do more. If an agent can implement offline editing, why stop there? Have it open a browser, disconnect, make an edit and reload. Show me the edit survived. If it didn’t, fix it and try again.</p>
        </section>
      </div>
    </div>
    <section class="passage taste">
      <h2>A lot of what I do now comes down to <em>taste.</em></h2>
      <p>I could ask an agent to design ten wildly different versions of a dialog asking me to confirm that I want to delete a file. I’m sure I’d have a favorite. Personally, I’d much rather just be able to undo it.</p>
      <p>Of course, now we have to keep a copy of something we’ve told someone we deleted. For how long? Who has access to it? Depending on what’s in that file, I might actually prefer the dialog.</p>
      <p>I’m perfectly comfortable letting an agent implement either option. I still think I have a much better feel for which one makes sense for the people using the product, and why. I’d be foolish to assume that’ll always be the case.</p>
    </section>
    <section class="passage idea">
      <h2>I think the future of software engineering is <em>ideas.</em></h2>
      <p>I think a lot of really good ideas come from knowing two things that very few people have a reason to know at the same time.</p>
      <p>Say a new model makes it absurdly cheap to transcribe ten years’ worth of city council meetings. There’s a good chance I’d read the announcement and move on.</p>
      <p>Now suppose I’d spent yesterday watching a local reporter scrub through hours of video trying to figure out when a particular zoning change was first proposed. I’d have a very different reaction to that announcement.</p>
      <figure class="intersection">
        <figcaption>
          <span>A problem I understand</span>
          <span>A new capability</span>
        </figcaption>
        ${ideaDrawing()}
        <p>An idea worth testing</p>
      </figure>
      <p class="outlook">What excites me is that I could probably have that reporter searching the recordings <em>the same afternoon.</em></p>
      <p>I keep having to reconsider which problems are too ambitious for me to take on. More and more, I’m limited by what I think to ask for.</p>
      <p>It’s funny how much time I spend figuring out how to give my agents more context. In this case, the single most useful thing I could’ve done as an engineer was spend yesterday with the reporter.</p>
    </section>
    <footer>${contacts}${topLink}</footer>`;
  bindJumps();
  const redraw = drawThreads(signal);
  animateIdea(signal);
  setupTheme(signal, redraw);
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

// Both complete bundles bend toward each other as their endpoints converge.
function ideaDrawing() {
  return `<svg aria-hidden="true" viewBox="0 0 1000 314" fill="none" stroke-width="2.8">
    <defs>
      <g id="bundle">
        ${'<path/>'.repeat(5)}
        <circle cx="200" cy="12" r="9" fill="currentColor" stroke="none"/>
        <circle class="tip" cy="302" r="11" fill="currentColor" stroke="none"/>
      </g>
    </defs>
    <use href="#bundle" stroke="currentColor"/>
    <use href="#bundle" transform="translate(1000 0) scale(-1 1)" color="var(--blue)" stroke="currentColor"/>
  </svg>`;
}

function animateIdea(signal) {
  const svg = portfolio.querySelector('.intersection svg');
  const curves = svg.querySelectorAll('path');
  const tip = svg.querySelector('.tip');
  let frame, previous;
  function draw() {
    const {top, height} = svg.getBoundingClientRect();
    const progress = (innerHeight - top) / (innerHeight * .44 + height * .5);
    const t = reducedMotion.matches ? 1 : Math.max(0, Math.min(1, progress));
    if (previous === t) return;
    previous = t;
    const bend = t*t*(3 - 2*t);
    const end = 215 + 285 * bend;
    tip.setAttribute('cx', end);
    curves.forEach((curve, i) => {
      const d = (i - 2) * 15;
      const waist = 125 + 535 * bend + d;
      const control = end + (1 - bend) * (185 - d);
      curve.setAttribute('d', `M200 12 C200 ${145+d} ${waist} ${54-d} ${waist} 160
        C${waist} ${232+d} ${control} ${210-d} ${end} 302`);
    });
  }
  function schedule() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(draw);
  }
  const observer = new ResizeObserver(schedule);
  observer.observe(portfolio);
  window.addEventListener('scroll', schedule, {signal, passive: true});
  window.addEventListener('resize', schedule, {signal});
  reducedMotion.addEventListener('change', schedule, {signal});
  signal.addEventListener('abort', () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
  });
  draw();
}

// Each of the ten strands follows the same four Bézier segments through three poses.
function poses(i) {
  const n = (i - 4.5) / 4.5;
  const row = i < 5 ? 120 : 380;
  const bend = (i % 5 - 2) * 26;
  // Each turn has a shared vertical tangent. The strands meet horizontally at the midpoint.
  const right = 404 + 53*n;
  const left = 500 - right;
  const spread = 33*n;
  // Match curvature on either side of each turn despite the unequal lengths.
  const handle = (74 + spread) * Math.sqrt((right - 322) / (right - 200));
  return [
    [
      29, 321 + 26*n,
      90, 203 + 70*n, 361 + 33*n, 336 + 2*n, 406 + 43*n, 157 + 40*n,
      451 + 53*n, -22 + 78*n, 101 + 68*n, 108 - 32*n, 92 + 44*n, 261 + 34*n,
      83 + 20*n, 414 + 100*n, 259 + 76*n, 462 - 48*n, 365 + 34*n, 370 - 28*n,
      409 + 16*n, 332 - 20*n, 443, 300 + 26*n, 474, 270 + 24*n
    ],
    [
      42, 250,
      68, 250, 94, 250, 119, 250,
      245 + bend, 250, 204 + bend, row, 360, row,
      375, row, 393, row, 411, row,
      425, row, 443, row, 458, row
    ],
    [
      42, 102,
      200, 102 - spread, right, 102 - spread, right, 176,
      right, 176 + handle, 322, 250, 250, 250,
      178, 250, left, 324 - handle, left, 324,
      left, 398 + spread, 300, 398 + spread, 458, 398
    ]
  ];
}

function drawThreads(signal) {
  const canvas = portfolio.querySelector('canvas');
  const drawing = portfolio.querySelector('.drawing');
  const outputs = drawing.querySelector('.outputs');
  const checks = drawing.querySelector('.checks');
  const ctx = canvas.getContext('2d');
  const scenes = Array.from(portfolio.querySelectorAll('.story section'));
  const strands = Array.from({length: 10}, (_,i) => poses(i));
  let centers, frame, end, stacked;
  function draw() {
    const y = scrollY + innerHeight/2;
    if (stacked) {
      const offset = Math.max(0, scenes[0].offsetHeight - drawing.clientHeight - 111 - scrollY);
      drawing.style.setProperty('--offset', offset + 'px');
    }
    if (scrollY > end) return;
    const stage = y < centers[1] ? 0 : 1;
    const t = Math.max(0, Math.min(1, (y-centers[stage])/(centers[stage+1]-centers[stage])));
    const mix = reducedMotion.matches ? Math.round(t) : t*t*(3-2*t);
    ctx.clearRect(0,0,500,500);
    ctx.strokeStyle = ctx.fillStyle = getComputedStyle(canvas).color;
    ctx.lineCap = 'round';
    const step = stage + mix;
    const labelOpacity = distance => Math.max(0, Math.min(1, (0.2 - distance) / .14));
    outputs.style.opacity = labelOpacity(Math.abs(step - 1));
    checks.style.opacity = labelOpacity(2 - step);
    ctx.lineWidth = 3.1;
    function dot(x, y, scale) {
      ctx.beginPath();
      ctx.arc(x, y, 8 * scale, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const strand of strands) {
      const points = strand[stage].map((v,i) => v + (strand[stage+1][i]-v)*mix);
      ctx.beginPath();
      ctx.moveTo(points[0], points[1]);
      for (let i = 2; i < points.length; i += 6) {
        ctx.bezierCurveTo(...points.slice(i, i+6));
      }
      ctx.stroke();
      if (step) dot(points[24], points[25], Math.min(step, 1));
    }
    if (step) dot(29 + 13*Math.min(step,1), stage ? 250 - 145*mix : 321 - 71*mix, Math.min(step, 1));
    if (stage) dot(250, 250, mix);
  }
  function position() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(draw);
  }
  function measure() {
    const size = Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 3));
    canvas.width = canvas.height = size;
    ctx.setTransform(size/500,0,0,size/500,0,0);
    centers = scenes.map(scene => scene.getBoundingClientRect().top + scrollY + scene.offsetHeight/2);
    end = scenes.at(-1).getBoundingClientRect().bottom + scrollY;
    stacked = getComputedStyle(drawing).gridColumnStart === '1';
    if (stacked) centers[0] = innerHeight/2;
    draw();
  }
  const resize = new ResizeObserver(measure);
  resize.observe(portfolio.querySelector('.story'));
  resize.observe(canvas);
  window.addEventListener('scroll', position, {signal, passive:true});
  reducedMotion.addEventListener('change', position, {signal});
  signal.addEventListener('abort', () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
  });
  measure();
  return draw;
}
