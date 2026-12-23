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
          <button class="down" data-to="1">How I work</button>
        </section>
        <section class="shift">
          <h2>Natural language is now a <em>programming interface.</em></h2>
          <p>You can build software to solve a problem you know well without learning a programming language.</p>
          <p>I specify behavior and constraints. AI agents write my code and tests. I evaluate both.</p>
        </section>
        <section class="context">
          <h2>The more I know about a problem, <em>the more I get out of my agents.</em></h2>
          <span class="diagram-description">Who benefits? What could break? How do I verify it?</span>
          <p>I talk to users about how they work, then trace a proposed change through the system to find dependencies and failure modes.</p>
        </section>
      </div>
    </div>
    <section class="engineering" aria-label="Engineering decisions">
      <dl>
        <div>
          <dt>${engineeringDrawing('stack')}Infrastructure</dt>
          <dd>How much application code would change if we switched model providers?</dd>
        </div>
        <div>
          <dt>${engineeringDrawing('windows')}Agent tooling</dt>
          <dd>Can a new model handle a task that used to require a custom tool?</dd>
        </div>
        <div>
          <dt>${engineeringDrawing('review')}Code review</dt>
          <dd>If a migration fails halfway through, can we safely run it again?</dd>
        </div>
      </dl>
    </section>
    <section class="proof">
      <div>
        <h2>I ask agents to verify their work.</h2>
        <p>For offline editing, I want proof that my changes survive a reload in a real browser.</p>
      </div>
      <ol>
        <li>Implement offline editing.</li>
        <li>Take the browser offline.</li>
        <li>Edit the document and reload.</li>
        <li>Compare the saved text to the edit.</li>
        <li>On failure, fix and retest.
          <svg class="retry" aria-hidden="true" viewBox="0 0 48 180" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M2 177 H16 Q44 177 44 149 V31 Q44 3 16 3 H2"/>
          </svg>
        </li>
      </ol>
    </section>
    <section class="taste">
      <p>Two people edit the same document offline.</p>
      <h2>When should they have to <em>resolve a conflict?</em></h2>
      <p>I’d merge independent edits automatically. If two people rewrite the same sentence, I’d preserve both versions and let them choose.</p>
    </section>
    <section class="idea">
      <h2>Where I look for <em>ideas</em></h2>
      <p>I look for workarounds people have come to accept. Changes in cost, policy or model capabilities can make an old problem solvable.</p>
      <figure class="intersection">
        <figcaption>
          <span>An unmet need</span>
          <span>A new capability</span>
        </figcaption>
        ${ideaDrawing()}
        <p>An idea worth testing</p>
      </figure>
      <div class="outlook">
        <h2>I think the hardest part of engineering will be deciding <em>what’s worth building.</em></h2>
        <p>I’m more ambitious about what I’ll take on with agents. Sometimes I can test an idea with users the same afternoon I think of it.</p>
      </div>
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

// Repeat the same line weight and ten contours as the initial.
function engineeringDrawing(shape) {
  const contours = Array.from({length: 10}, (_, i) => {
    const offset = i - 4.5;
    let mark;
    if (shape === 'stack') {
      const y = 9 * Math.floor(i / 2) + 3 * i;
      mark = `<path transform="translate(0 ${y})" d="M18 48 Q10 44 18 40 L94 5 Q100 2 106 5 L182 40 Q190 44 182 48 L106 83 Q100 86 94 83 Z"/>`;
    } else if (shape === 'windows') {
      const x = 9 + i * 8;
      const y = 5 + i * 6;
      mark = `<rect x="${x}" y="${y}" width="110" height="84" rx="7"/><path d="M${x} ${y + 16}h110"/>`;
    } else {
      mark = `<path transform="translate(0 ${4*i})" d="M16 55 L75 114 L183 6"/>`;
    }
    return `<g style="--offset:${offset}">${mark}</g>`;
  });
  return `<svg class="${shape}" aria-hidden="true" viewBox="0 0 200 152" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.6">${contours.join('')}</svg>`;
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
      42, 105,
      150, 105, 315 + 54*n, 54 + 42*n, 399 + 44*n, 138,
      462 + 37*n, 201 - 32*n, 380, 250, 250, 250,
      120, 250, 38 - 37*n, 299 + 32*n, 101 - 44*n, 362,
      185 - 54*n, 446 - 42*n, 350, 395, 458, 395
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
