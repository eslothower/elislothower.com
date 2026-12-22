function tenfold(signal) {
  portfolio.innerHTML = `
    <div class="thread">
      <div class="drawing"><canvas aria-hidden="true"></canvas></div>
      <div class="story">
        <section class="intro">
          <h1>Hi, I’m Eli<span>.</span></h1>
          <p>I’m a software engineer at ${coteach}, and I don’t write a single line of code <em>by hand</em> anymore.</p>
          <p>I studied computer science at Carnegie Mellon and worked on national security at Lockheed Martin Space.</p>
          ${contacts}
          <button class="down" data-to="1">Some thoughts on AI</button>
        </section>
        <section class="shift">
          <p>${confession}</p>
          <h2>What’s interesting, though, is that I think I’m a significantly <em>better</em> software engineer today than I’ve ever been.</h2>
          <p>${team}</p>
        </section>
        <section class="decisions">
          <p>${systems}</p>
          <h2>${questions[0]}</h2>
          <p>${questions[1]}</p>
          <h2>${questions[2]}</h2>
          <p>And does this feature <em>really</em> require three stacked tab bars?</p>
        </section>
      </div>
    </div>
    <section class="possibilities">
      <h2>AI could build <em>ten wildly different versions</em> of the same feature and, if I asked it to, spend days polishing all ten.</h2>
      <p>Actually, I had AI do exactly that with the next five words.</p>
    </section>
    ${specimenGallery()}
    <section class="taste">
      <p>Something I didn’t anticipate when I went into computer science is how much of my job would come down to</p>
      <h2>Taste.</h2>
      <p>Sometimes that means picking the best of ten options. Sometimes it takes seeing all ten to realize I’ve asked AI to solve the wrong problem entirely. I still think it’s pretty horrible at catching that.</p>
    </section>
    <section class="idea">
      <p>${rethink}</p>
      <h2>For all the trouble I just went to giving you ten options, I only had <em>one idea.</em></h2>
      <p>${ideas}</p>
    </section>
    <section class="future">
      <p>${future}</p>
      <h2>${ending}</h2>
    </section>
    <footer>${contacts}${topLink}</footer>`;
  bindJumps();
  drawThreads(signal);
  animateGallery(signal);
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
    ctx.strokeStyle = ctx.fillStyle = '#183eff';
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
}
