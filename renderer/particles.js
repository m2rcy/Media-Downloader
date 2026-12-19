(() => {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const canvas = document.getElementById('particlesCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });

  let width = 0;
  let height = 0;
  let rafId = null;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const PARTICLE_COUNT = 38;
  const MAX_DIST_SQ = 115 * 115;

  const mouse = { x: -9999, y: -9999 };
  const particles = [];

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createParticle() {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: 1.1 + Math.random() * 1.4,
      a: 0.18 + Math.random() * 0.32
    };
  }

  function init() {
    resize();
    particles.length = 0;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push(createParticle());
    }
  }

  function step() {
    if (document.hidden) {
      rafId = null;
      return;
    }

    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      // Gentle mouse drift
      const mdx = p.x - mouse.x;
      const mdy = p.y - mouse.y;
      const mdSq = mdx * mdx + mdy * mdy;
      if (mdSq < 10000 && mdSq > 1) {
        const force = (1 - Math.sqrt(mdSq) / 100) * 0.12;
        p.vx += (mdx / Math.sqrt(mdSq)) * force;
        p.vy += (mdy / Math.sqrt(mdSq)) * force;
      }

      // Clamp velocity softly
      const speedSq = p.vx * p.vx + p.vy * p.vy;
      if (speedSq > 0.36) {
        const scale = 0.6 / Math.sqrt(speedSq);
        p.vx *= scale;
        p.vy *= scale;
      }

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < -10) p.x = width + 10;
      else if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10;
      else if (p.y > height + 10) p.y = -10;

      ctx.fillStyle = `rgba(255, 255, 255, ${p.a})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();

      // Subtle connecting lines
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < MAX_DIST_SQ) {
          const alpha = (1 - distSq / MAX_DIST_SQ) * 0.1;
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
    }

    rafId = requestAnimationFrame(step);
  }

  function start() {
    if (!rafId && !document.hidden) {
      rafId = requestAnimationFrame(step);
    }
  }

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener(
    'mousemove',
    (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    },
    { passive: true }
  );
  window.addEventListener('mouseleave', () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) start();
  });

  init();
  start();
})();
