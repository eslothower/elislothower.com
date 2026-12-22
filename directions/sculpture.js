// Corresponding points on five surfaces let the shape follow the reader's scroll.
function startSculpture(root, signal, motion) {
  const canvas = root.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const chapters = Array.from(root.querySelectorAll('section'));
  const buttons = root.querySelectorAll('.index button');
  const {sin, cos, PI} = Math;
  const rows = 340;
  const cols = 60;
  const shapes = chapters.map(() => new Float32Array(rows * cols * 3));
  for (let i = 0; i < rows; i++) {
    const t = i / rows * 2 * PI;
    const phase = t * 3;
    const ring = .53 + .22 * cos(phase);
    for (let j = 0; j < cols; j++) {
      const index = (i * cols + j) * 3;
      const u = j / cols * 2 * PI;
      const radius = ring + .205 * cos(u);
      shapes[0].set([radius * cos(2*t), radius * sin(2*t), .37 * sin(phase) + .205 * sin(u)], index);

      const wave = .73 + .13 * cos(t * 6 + u * 3);
      shapes[1].set([wave * sin(u/2) * cos(t), wave * sin(u/2) * sin(t), wave * cos(u/2)], index);

      const helix = .41 + .19 * sin(u);
      shapes[2].set([helix * cos(t*3), t/PI - 1 + .16 * cos(u), helix * sin(t*3)], index);

      const petal = .57 + .21 * cos(5*t) + .19 * cos(u);
      shapes[3].set([petal * sin(t), petal * cos(t), .36 * sin(u+t*5)], index);

      const ripple = .58 + .3 * cos(u);
      shapes[4].set([ripple*cos(t), ripple*sin(t), .38*sin(2*t) + .27*sin(u)], index);
    }
  }

  let frame, size, progress, angle = -.23, last = 0;
  let tilt = .43, targetTilt = .43;
  function readScroll() {
    const y = scrollY + innerHeight/2;
    progress = 0;
    for (let i = 0; i < chapters.length - 1; i++) {
      const from = chapters[i].offsetTop + chapters[i].offsetHeight/2;
      const to = chapters[i+1].offsetTop + chapters[i+1].offsetHeight/2;
      const fraction = Math.max(0, Math.min(1, (y - from) / (to - from)));
      progress += fraction * fraction * (3 - 2 * fraction);
    }
    buttons.forEach((button, i) => {
      if (i === Math.round(progress)) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    if (motion.matches) draw();
  }

  function draw() {
    ctx.clearRect(0,0,size,size);
    const stage = motion.matches ? Math.round(progress) : Math.floor(progress);
    const start = shapes[stage];
    const end = shapes[stage+1] || start;
    const mix = motion.matches ? 0 : progress - stage;
    const xAngle = tilt + progress * .35;
    const yAngle = angle + progress * PI;
    const a = cos(xAngle), b = sin(xAngle), c = cos(yAngle), d = sin(yAngle);
    ctx.fillStyle = '#e2f1ff';
    for (let i=0; i<start.length; i+=3) {
      const x = start[i] + (end[i] - start[i]) * mix;
      const y = start[i+1] + (end[i+1] - start[i+1]) * mix;
      const z = start[i+2] + (end[i+2] - start[i+2]) * mix;
      const side = x*c - z*d;
      const depth = z*c + x*d;
      const up = y*a - depth*b;
      const front = depth*a + y*b;
      const scale = size * .42 / (1 - .23*front);
      const dot = Math.max(1, size * (.0021 + .0012*front));
      ctx.globalAlpha = Math.max(.12, Math.min(1, .55 + .48*front));
      ctx.fillRect(size/2 + side*scale, size/2 + up*scale, dot, dot);
    }
  }

  function animate(time) {
    if (motion.matches || signal.aborted) return;
    if (time - last >= 30) {
      angle += Math.min(50, time - last) * .00016;
      last = time;
      tilt += (targetTilt-tilt) * .06;
      draw();
    }
    frame = requestAnimationFrame(animate);
  }
  function resize() {
    size = Math.min(1500, Math.round(canvas.clientWidth * devicePixelRatio));
    canvas.width = canvas.height = size;
    readScroll();
    draw();
  }
  window.addEventListener('pointermove', e => {
    targetTilt = .43 + (e.clientY/innerHeight - .5) * .95;
  }, {signal});
  window.addEventListener('resize', resize, {signal});
  window.addEventListener('scroll', readScroll, {signal, passive:true});
  motion.addEventListener('change', () => {
    cancelAnimationFrame(frame);
    readScroll();
    animate(0);
  }, {signal});
  signal.addEventListener('abort', () => cancelAnimationFrame(frame));
  resize();
  animate(0);
}
