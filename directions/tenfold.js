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
          <div class="branches"><span>One change</span><span>Who does it help?</span><span>What could break?</span></div>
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
          <h2>I don’t think I’ve ever had <em>this much fun</em> building software.</h2>
          <p>AI writes all of my code nowadays. At Coteach we’re shipping faster than ever and, honestly, I think the software’s better too.</p>
          <p>Sure, AI is another rung on the abstraction ladder. But it’s one hell of a jump when the next programming language is whichever one you already speak.</p>
        </section>
        <section class="context">
          <p>I love that just about anyone can build software now.</p>
          <h2>Ironically, <em>the more I know</em> about something, the more I get out of my agents.</h2>
          <span class="diagram-description">One change. Who does it help? What could break?</span>
          <p>I need context just as badly as they do. Understanding the architecture helps. So does spending a lot more time talking to users.</p>
        </section>
      </div>
    </div>
    <section class="engineering" aria-label="Engineering decisions">
      <dl>
        <div>
          <dt>${engineeringDrawing('stack')}Infrastructure</dt>
          <dd>What can Cloudflare handle for us? How painful would it be to switch model providers tomorrow?</dd>
        </div>
        <div>
          <dt>${engineeringDrawing('windows')}Tools for both of us</dt>
          <dd>Every new model has me wondering how much of my elaborate agent setup I can delete.</dd>
        </div>
        <div>
          <dt>${engineeringDrawing('review')}Code review</dt>
          <dd>I like reviewing a data migration early enough to ask if we even need one.</dd>
        </div>
      </dl>
    </section>
    <section class="proof">
      <div>
        <h2>I think we vastly underestimate what our agents can do.</h2>
        <p>Myself included. So I keep asking mine for a little more.</p>
      </div>
      <ol>
        <li>Let me edit this file offline.</li>
        <li>Go offline in a real browser.</li>
        <li>Edit it. Close the tab.</li>
        <li>Reopen it. Show me the edit.</li>
        <li>Gone? Fix it and try again.
          <svg class="retry" aria-hidden="true" viewBox="0 0 48 180" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M2 177 H16 Q44 177 44 149 V31 Q44 3 16 3 H2"/>
          </svg>
        </li>
      </ol>
    </section>
    <section class="taste">
      <p>My agent can show me that every tab works.</p>
      <h2>Does this feature <em>really</em> need three stacked tab bars?</h2>
      <p>AI is still pretty horrible at questions of taste, in my opinion. Ask me again in six months.</p>
    </section>
    <section class="idea">
      <h2>Personally, I think <em>ideas</em> are how I’ll earn my keep.</h2>
      <p>I want to understand the economics of someone’s industry, the politics surrounding it, and the particularly annoying thing they have to do every Tuesday.</p>
      <figure class="intersection">
        <figcaption>
          <span>A conversation I had six months ago</span>
          <span>A model that came out this morning</span>
        </figcaption>
        ${ideaDrawing()}
        <p>“Wait, I can fix that now.”</p>
      </figure>
      <p class="afternoon">And I can call that person back <em>this afternoon</em>, put something in their hands and find out if I was right.</p>
    </section>
    <footer>${contacts}${topLink}</footer>`;
  bindJumps();
  const redraw = drawThreads(signal);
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

// The two sets of five strands meet at a single point.
function ideaDrawing() {
  const paths = Array.from({length: 5}, (_, i) => {
    const d = (i - 2) * 15;
    return `<path pathLength="1" d="M200 12 C200 ${145+d} ${660+d} ${54-d} ${660+d} 160
      C${660+d} ${232+d} 500 ${210-d} 500 302"/>`;
  }).join('');
  return `<svg aria-hidden="true" viewBox="0 0 1000 314" fill="none" stroke-width="2.8">
    <g stroke="currentColor">${paths}</g>
    <g transform="translate(1000 0) scale(-1 1)" stroke="var(--blue)">${paths}</g>
    <circle cx="200" cy="12" r="9" fill="currentColor"/>
    <circle cx="800" cy="12" r="9" fill="var(--blue)"/>
    <circle cx="500" cy="302" r="11" fill="var(--blue)"/>
  </svg>`;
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
    const fan = stage === 1 ? mix : 0;
    branches.style.opacity = Math.max(0, Math.min(1, (fan - .82) / .16));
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
