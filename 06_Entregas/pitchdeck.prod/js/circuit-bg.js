/**
 * PetroShield / AxeGuard — Ambient Circuit-Mesh Background
 * Orthogonal PCB traces + slow telemetry pulses framing the slide perimeter.
 * Auto-pauses on heavy iframe/video slides for 100% stage stability.
 */
(function () {
  const canvas = document.getElementById('bg-circuit-mesh');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let traces = [];
  let pulses = [];
  let running = true;
  let rafId = null;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    generateTraces();
    if (prefersReduced) drawFrame(0);
  }

  function generateTraces() {
    traces = [];
    pulses = [];
    const step = 36;
    const count = Math.max(28, Math.floor((width + height) / 68));

    for (let i = 0; i < count; i++) {
      // Anchor traces near the edges so the center stays clean for 1s anchors
      const edge = i % 4;
      let x, y;
      if (edge === 0) {
        x = Math.floor(Math.random() * (width / step)) * step;
        y = 0;
      } else if (edge === 1) {
        x = width;
        y = Math.floor(Math.random() * (height / step)) * step;
      } else if (edge === 2) {
        x = Math.floor(Math.random() * (width / step)) * step;
        y = height;
      } else {
        x = 0;
        y = Math.floor(Math.random() * (height / step)) * step;
      }

      const pts = [{ x, y }];
      const segments = 3 + Math.floor(Math.random() * 4);
      let dir = edge === 0 ? 1 : edge === 1 ? 2 : edge === 2 ? 3 : 0; // inward

      for (let s = 0; s < segments; s++) {
        const len = (2 + Math.floor(Math.random() * 4)) * step;
        const diag = Math.random() < 0.35;
        let dx = 0, dy = 0;
        if (dir === 0) dx = len;
        if (dir === 1) dy = len;
        if (dir === 2) dx = -len;
        if (dir === 3) dy = -len;
        if (diag) {
          dx = dx === 0 ? (Math.random() < 0.5 ? step : -step) : dx;
          dy = dy === 0 ? (Math.random() < 0.5 ? step : -step) : dy;
        }
        x += dx;
        y += dy;
        pts.push({ x, y });
        dir = (dir + (Math.random() < 0.5 ? 1 : 3)) % 4;
      }

      const isCyan = Math.random() < 0.28;
      traces.push({
        pts,
        color: isCyan ? '34, 211, 238' : '0, 229, 153',
        alpha: 0.055 + Math.random() * 0.055,
      });

      if (Math.random() < 0.55) {
        pulses.push({
          traceIdx: i,
          t: Math.random(),
          speed: 0.0008 + Math.random() * 0.0014,
          color: isCyan ? '#22D3EE' : '#00E599',
        });
      }
    }
  }

  function pointAlongTrace(pts, t) {
    const totalSegs = pts.length - 1;
    const scaled = t * totalSegs;
    const idx = Math.min(Math.floor(scaled), totalSegs - 1);
    const localT = scaled - idx;
    const a = pts[idx];
    const b = pts[idx + 1];
    return {
      x: a.x + (b.x - a.x) * localT,
      y: a.y + (b.y - a.y) * localT,
    };
  }

  function drawDotGrid() {
    ctx.fillStyle = 'rgba(0, 229, 153, 0.055)';
    const spacing = 44;
    for (let x = 22; x < width; x += spacing) {
      for (let y = 22; y < height; y += spacing) {
        // Keep center subtle
        const nx = (x - width * 0.5) / (width * 0.5);
        const ny = (y - height * 0.5) / (height * 0.5);
        const dist = Math.sqrt(nx * nx + ny * ny);
        if (dist < 0.52) continue;
        ctx.fillRect(x, y, 1.4, 1.4);
      }
    }
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);
    drawDotGrid();

    // Draw PCB traces
    for (const tr of traces) {
      ctx.beginPath();
      ctx.moveTo(tr.pts[0].x, tr.pts[0].y);
      for (let i = 1; i < tr.pts.length; i++) {
        ctx.lineTo(tr.pts[i].x, tr.pts[i].y);
      }
      ctx.strokeStyle = `rgba(${tr.color}, ${tr.alpha})`;
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // End node pad
      const end = tr.pts[tr.pts.length - 1];
      ctx.beginPath();
      ctx.arc(end.x, end.y, 2.4, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${tr.color}, ${tr.alpha * 1.9})`;
      ctx.fill();
    }

    // Draw slow telemetry pulses
    for (const p of pulses) {
      const tr = traces[p.traceIdx];
      if (!tr) continue;
      p.t += p.speed;
      if (p.t > 1) p.t = 0;

      const pos = pointAlongTrace(tr.pts, p.t);
      const grad = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, 10);
      grad.addColorStop(0, p.color);
      grad.addColorStop(1, 'rgba(0, 229, 153, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 10, 0, Math.PI * 2);
      ctx.fill();
    }

    // Soft radial mask to keep the center ultra-clean
    const mask = ctx.createRadialGradient(
      width * 0.5, height * 0.5, Math.min(width, height) * 0.18,
      width * 0.5, height * 0.5, Math.max(width, height) * 0.65
    );
    mask.addColorStop(0, 'rgba(4, 13, 16, 0.55)');
    mask.addColorStop(1, 'rgba(4, 13, 16, 0)');
    ctx.fillStyle = mask;
    ctx.fillRect(0, 0, width, height);
  }

  function loop() {
    if (!running || prefersReduced) return;
    drawFrame();
    rafId = requestAnimationFrame(loop);
  }

  window.CircuitBG = {
    pause() {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      document.body.classList.add('bg-paused');
    },
    resume() {
      if (prefersReduced || document.body.classList.contains('bg-hidden')) return;
      document.body.classList.remove('bg-paused');
      if (!running) {
        running = true;
        loop();
      }
    },
    toggle() {
      const hidden = document.body.classList.toggle('bg-hidden');
      if (hidden) {
        this.pause();
      } else {
        this.resume();
      }
    },
  };

  window.addEventListener('resize', resize);
  resize();
  if (!prefersReduced) loop();
})();
