/* ══════════════════════════════════════════════════════════════════════
   THODAKKAM MEDIA — Lightweight 3D Cinema Canvas Engine (Lag-Free)
   Optimized for silky 60fps: capped DPR, zero per-frame gradient churn
   in particle loops, automatic IntersectionObserver pause when offscreen,
   and full prefers-reduced-motion / Pause motion support.
   ══════════════════════════════════════════════════════════════════════ */

(function (global) {
  'use strict';

  const GOLD_RGB = '235, 185, 73';
  const AMBER_RGB = '210, 148, 42';
  const CREAM_RGB = '255, 232, 178';

  function rotX(p, a) {
    const c = Math.cos(a), s = Math.sin(a);
    return { x: p.x, y: p.y * c - p.z * s, z: p.y * s + p.z * c };
  }
  function rotY(p, a) {
    const c = Math.cos(a), s = Math.sin(a);
    return { x: p.x * c + p.z * s, y: p.y, z: -p.x * s + p.z * c };
  }
  function rotZ(p, a) {
    const c = Math.cos(a), s = Math.sin(a);
    return { x: p.x * c - p.y * s, y: p.x * s + p.y * c, z: p.z };
  }
  function project(p, fov, cx, cy) {
    const scale = fov / Math.max(120, fov + p.z);
    return { x: cx + p.x * scale, y: cy + p.y * scale, scale, z: p.z };
  }

  /* ── 1. LIGHTWEIGHT 3D HERO STAGE ─────────────────────────────────── */
  function createHeroCinema3D(canvas) {
    if (!canvas) return { setPaused() {} };
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return { setPaused() {} };

    let width = 0, height = 0, dpr = 1;
    let rafId = null;
    let paused = false;
    let inView = true;
    let t = 0;
    let mouseX = 0, mouseY = 0;
    let smoothMX = 0, smoothMY = 0;

    // Pre-baked soft radial bokeh sprite (avoids allocating gradients every frame!)
    const bokehSprite = document.createElement('canvas');
    bokehSprite.width = 48;
    bokehSprite.height = 48;
    const bctx = bokehSprite.getContext('2d');
    const bg = bctx.createRadialGradient(24, 24, 0, 24, 24, 24);
    bg.addColorStop(0, `rgba(${CREAM_RGB}, 0.85)`);
    bg.addColorStop(0.45, `rgba(${GOLD_RGB}, 0.35)`);
    bg.addColorStop(1, 'rgba(0,0,0,0)');
    bctx.fillStyle = bg;
    bctx.fillRect(0, 0, 48, 48);

    // Lean floating dust motes (34 instead of 68 for fast frame times)
    const motes = [];
    for (let i = 0; i < 34; i++) {
      motes.push({
        x: (Math.random() - 0.5) * 1600,
        y: (Math.random() - 0.5) * 950,
        z: (Math.random() - 0.5) * 760,
        r: Math.random() < 0.22 ? 6 + Math.random() * 5 : 2 + Math.random() * 2.5,
        speed: 0.14 + Math.random() * 0.32,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.2 + Math.random() * 0.32
      });
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const rect = canvas.getBoundingClientRect();
      width = Math.max(320, Math.round(rect.width || window.innerWidth));
      height = Math.max(420, Math.round(rect.height || window.innerHeight));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawAtmosphere(cx, cy) {
      // Soft central warm tungsten glow
      const halo = ctx.createRadialGradient(cx, cy * 0.86, 20, cx, cy * 0.86, Math.min(width, height) * 0.58);
      halo.addColorStop(0, `rgba(${GOLD_RGB}, 0.17)`);
      halo.addColorStop(0.5, `rgba(${AMBER_RGB}, 0.06)`);
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, width, height);

      // Gentle diagonal projector beams
      ctx.save();
      ctx.translate(-width * 0.04, -height * 0.04);
      ctx.rotate(0.56 + smoothMX * 0.04);
      const g1 = ctx.createLinearGradient(0, 0, 0, height * 1.1);
      g1.addColorStop(0, `rgba(${GOLD_RGB}, 0.20)`);
      g1.addColorStop(0.5, `rgba(${AMBER_RGB}, 0.06)`);
      g1.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g1;
      ctx.beginPath();
      ctx.moveTo(-16, 0);
      ctx.lineTo(16, 0);
      ctx.lineTo(width * 0.34, height * 1.2);
      ctx.lineTo(-width * 0.18, height * 1.2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function draw3DFilmRing(cx, cy, time) {
      const radius = Math.min(width * 0.42, 460);
      const bandHalf = 20;
      const segs = 36; // Smooth yet ultra-fast
      const fov = 920;

      const tiltX = 1.18 + smoothMY * 0.16;
      const tiltZ = -0.2 + smoothMX * 0.12;
      const spin = time * 0.16;

      const strips = [];
      for (let i = 0; i < segs; i++) {
        const a0 = (i / segs) * Math.PI * 2 + spin;
        const a1 = ((i + 0.88) / segs) * Math.PI * 2 + spin;

        let p0t = rotZ(rotX({ x: Math.cos(a0) * radius, y: -bandHalf, z: Math.sin(a0) * radius }, tiltX), tiltZ);
        let p0b = rotZ(rotX({ x: Math.cos(a0) * radius, y: bandHalf, z: Math.sin(a0) * radius }, tiltX), tiltZ);
        let p1t = rotZ(rotX({ x: Math.cos(a1) * radius, y: -bandHalf, z: Math.sin(a1) * radius }, tiltX), tiltZ);
        let p1b = rotZ(rotX({ x: Math.cos(a1) * radius, y: bandHalf, z: Math.sin(a1) * radius }, tiltX), tiltZ);

        strips.push({
          avgZ: (p0t.z + p0b.z + p1t.z + p1b.z) * 0.25,
          q0: project(p0t, fov, cx, cy * 0.86),
          q1: project(p1t, fov, cx, cy * 0.86),
          q2: project(p1b, fov, cx, cy * 0.86),
          q3: project(p0b, fov, cx, cy * 0.86)
        });
      }

      strips.sort((a, b) => b.avgZ - a.avgZ);

      for (const s of strips) {
        const depthNorm = Math.max(0, Math.min(1, 1 - (s.avgZ + radius) / (radius * 2.15)));
        const alpha = 0.07 + depthNorm * 0.28;
        ctx.beginPath();
        ctx.moveTo(s.q0.x, s.q0.y);
        ctx.lineTo(s.q1.x, s.q1.y);
        ctx.lineTo(s.q2.x, s.q2.y);
        ctx.lineTo(s.q3.x, s.q3.y);
        ctx.closePath();
        ctx.fillStyle = `rgba(${GOLD_RGB}, ${(0.015 + depthNorm * 0.075).toFixed(3)})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(${depthNorm > 0.55 ? CREAM_RGB : GOLD_RGB}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 0.6 + depthNorm * 0.6;
        ctx.stroke();
      }
    }

    function drawDustMotes(cx, cy, time) {
      const fov = 780;
      for (const m of motes) {
        const driftY = ((m.y - time * m.speed * 16) % 950 + 950) % 950 - 475;
        const driftX = m.x + Math.sin(time * 0.3 + m.phase) * 18;
        const p = rotY({ x: driftX, y: driftY, z: m.z }, smoothMX * 0.08);
        const q = project(p, fov, cx, cy);
        if (q.x < -30 || q.x > width + 30 || q.y < -30 || q.y > height + 30) continue;

        const size = Math.max(3, m.r * q.scale * 2.2);
        ctx.globalAlpha = m.alpha * (0.65 + 0.35 * Math.sin(time * 1.1 + m.phase));
        ctx.drawImage(bokehSprite, q.x - size * 0.5, q.y - size * 0.5, size, size);
      }
      ctx.globalAlpha = 1;
    }

    function canRun() {
      return !paused && inView && !document.hidden;
    }

    function renderFrame() {
      smoothMX += (mouseX - smoothMX) * 0.06;
      smoothMY += (mouseY - smoothMY) * 0.06;
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.5;
      drawAtmosphere(cx, cy);
      draw3DFilmRing(cx, cy, t);
      drawDustMotes(cx, cy, t);
    }

    function loop() {
      if (!canRun()) {
        rafId = null;
        return;
      }
      renderFrame();
      t += 0.016;
      rafId = requestAnimationFrame(loop);
    }

    function startLoop() {
      if (!rafId && canRun()) {
        rafId = requestAnimationFrame(loop);
      }
    }

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resize();
        renderFrame();
      }, 120);
    }, { passive: true });

    window.addEventListener('mousemove', (e) => {
      if (!canRun()) return;
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (canRun()) startLoop();
    });

    // Automatically pause hero canvas when scrolled below the hero fold (saves CPU/GPU!)
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        inView = entries[0].isIntersecting;
        if (inView) startLoop();
        else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      }, { threshold: 0.02 });
      io.observe(canvas);
    }

    resize();
    renderFrame();
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) paused = true;
    else startLoop();

    return {
      setPaused(isPaused) {
        paused = isPaused;
        if (paused && rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        } else {
          startLoop();
        }
      }
    };
  }

  global.Cinema3D = { createHeroCinema3D };
})(window);
