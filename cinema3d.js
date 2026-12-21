/* ══════════════════════════════════════════════════════════════════════
   THOODAKKAM MEDIA — Zero-Dependency Real-Time 3D Cinema Canvas Engine
   Procedural 3D projection: rotating filmstrip torus, aperture iris,
   volumetric tungsten projector cones, bokeh dust, and 5 bespoke 3D
   service dioramas. Respects prefers-reduced-motion & pause toggle.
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

  /* ── 1. FULL-BLEED 3D HERO STAGE ──────────────────────────────────── */
  function createHeroCinema3D(canvas) {
    if (!canvas) return { setPaused() {} };
    const ctx = canvas.getContext('2d');
    if (!ctx) return { setPaused() {} };

    let width = 0, height = 0, dpr = 1;
    let rafId = null;
    let paused = false;
    let t = 0;
    let mouseX = 0, mouseY = 0;
    let smoothMX = 0, smoothMY = 0;
    let scrollFactor = 0;

    // Seeded-like floating 3D dust motes / anamorphic bokeh orbs
    const motes = [];
    for (let i = 0; i < 68; i++) {
      motes.push({
        x: (Math.random() - 0.5) * 1800,
        y: (Math.random() - 0.5) * 1100,
        z: (Math.random() - 0.5) * 900,
        r: Math.random() < 0.16 ? 2.8 + Math.random() * 4.2 : 0.9 + Math.random() * 1.9,
        speed: 0.15 + Math.random() * 0.42,
        phase: Math.random() * Math.PI * 2,
        bright: Math.random() < 0.3
      });
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = Math.max(320, rect.width || window.innerWidth);
      height = Math.max(420, rect.height || window.innerHeight);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawProjectorBeams(cx, cy, time) {
      const swayL = Math.sin(time * 0.28) * 0.08 + smoothMX * 0.06;
      const swayR = Math.cos(time * 0.24) * 0.08 - smoothMX * 0.05;

      // Left warm tungsten cone
      ctx.save();
      ctx.translate(-width * 0.06, -height * 0.05);
      ctx.rotate(0.55 + swayL);
      const g1 = ctx.createLinearGradient(0, 0, 0, height * 1.15);
      g1.addColorStop(0, `rgba(${GOLD_RGB}, 0.28)`);
      g1.addColorStop(0.45, `rgba(${AMBER_RGB}, 0.11)`);
      g1.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g1;
      ctx.beginPath();
      ctx.moveTo(-18, 0);
      ctx.lineTo(18, 0);
      ctx.lineTo(width * 0.38, height * 1.25);
      ctx.lineTo(-width * 0.22, height * 1.25);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Right soft amber spotlight cone
      ctx.save();
      ctx.translate(width * 1.05, -height * 0.04);
      ctx.rotate(-0.56 + swayR);
      const g2 = ctx.createLinearGradient(0, 0, 0, height * 1.1);
      g2.addColorStop(0, `rgba(${CREAM_RGB}, 0.20)`);
      g2.addColorStop(0.42, `rgba(${GOLD_RGB}, 0.09)`);
      g2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g2;
      ctx.beginPath();
      ctx.moveTo(-16, 0);
      ctx.lineTo(16, 0);
      ctx.lineTo(width * 0.28, height * 1.2);
      ctx.lineTo(-width * 0.32, height * 1.2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Warm central halo behind hero lockup
      const halo = ctx.createRadialGradient(cx, cy * 0.86, 20, cx, cy * 0.86, Math.min(width, height) * 0.56);
      halo.addColorStop(0, `rgba(${GOLD_RGB}, 0.16)`);
      halo.addColorStop(0.45, `rgba(${AMBER_RGB}, 0.06)`);
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, width, height);
    }

    function drawApertureIris(cx, cy, time) {
      const baseR = Math.min(width, height) * 0.34;
      const blades = 8;
      ctx.save();
      ctx.translate(cx + smoothMX * 18, cy * 0.88 + smoothMY * 12);
      ctx.rotate(time * 0.045);

      for (let i = 0; i < blades; i++) {
        const a = (i / blades) * Math.PI * 2;
        const breathe = 1 + Math.sin(time * 0.55) * 0.035;
        ctx.save();
        ctx.rotate(a);
        ctx.beginPath();
        ctx.moveTo(baseR * 0.52 * breathe, -14);
        ctx.quadraticCurveTo(baseR * 0.82 * breathe, baseR * 0.26, baseR * 1.02 * breathe, baseR * 0.08);
        ctx.strokeStyle = `rgba(${GOLD_RGB}, 0.09)`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    function draw3DFilmRing(cx, cy, time) {
      const radius = Math.min(width * 0.42, 460);
      const bandHalf = 22;
      const segs = 56;
      const fov = 920;

      const tiltX = 1.18 + smoothMY * 0.22 + scrollFactor * 0.28;
      const tiltZ = -0.22 + smoothMX * 0.18;
      const spin = time * 0.18;

      const strips = [];
      for (let i = 0; i < segs; i++) {
        const a0 = (i / segs) * Math.PI * 2 + spin;
        const a1 = ((i + 0.88) / segs) * Math.PI * 2 + spin;

        let p0t = { x: Math.cos(a0) * radius, y: -bandHalf, z: Math.sin(a0) * radius };
        let p0b = { x: Math.cos(a0) * radius, y: bandHalf, z: Math.sin(a0) * radius };
        let p1t = { x: Math.cos(a1) * radius, y: -bandHalf, z: Math.sin(a1) * radius };
        let p1b = { x: Math.cos(a1) * radius, y: bandHalf, z: Math.sin(a1) * radius };

        p0t = rotZ(rotX(p0t, tiltX), tiltZ);
        p0b = rotZ(rotX(p0b, tiltX), tiltZ);
        p1t = rotZ(rotX(p1t, tiltX), tiltZ);
        p1b = rotZ(rotX(p1b, tiltX), tiltZ);

        const avgZ = (p0t.z + p0b.z + p1t.z + p1b.z) * 0.25;
        strips.push({
          avgZ,
          q0: project(p0t, fov, cx, cy * 0.86),
          q1: project(p1t, fov, cx, cy * 0.86),
          q2: project(p1b, fov, cx, cy * 0.86),
          q3: project(p0b, fov, cx, cy * 0.86),
          isSprocket: i % 2 === 0
        });
      }

      // Painter's algorithm sort: back to front
      strips.sort((a, b) => b.avgZ - a.avgZ);

      for (const s of strips) {
        const depthNorm = Math.max(0, Math.min(1, 1 - (s.avgZ + radius) / (radius * 2.15)));
        const alpha = 0.06 + depthNorm * 0.34;
        const fillAlpha = 0.02 + depthNorm * 0.11;

        ctx.beginPath();
        ctx.moveTo(s.q0.x, s.q0.y);
        ctx.lineTo(s.q1.x, s.q1.y);
        ctx.lineTo(s.q2.x, s.q2.y);
        ctx.lineTo(s.q3.x, s.q3.y);
        ctx.closePath();

        ctx.fillStyle = `rgba(${GOLD_RGB}, ${fillAlpha.toFixed(3)})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(${depthNorm > 0.55 ? CREAM_RGB : GOLD_RGB}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 0.65 + depthNorm * 0.7;
        ctx.stroke();

        // Film frame sprocket notches along edges
        if (s.isSprocket && depthNorm > 0.25) {
          const sx = (s.q0.x + s.q1.x) * 0.5;
          const sy = (s.q0.y + s.q1.y) * 0.5 + (s.q3.y - s.q0.y) * 0.16;
          const bx = (s.q3.x + s.q2.x) * 0.5;
          const by = (s.q3.y + s.q2.y) * 0.5 - (s.q3.y - s.q0.y) * 0.16;
          const sz = Math.max(1.2, 2.6 * s.q0.scale);
          ctx.fillStyle = `rgba(7, 6, 5, ${0.45 + depthNorm * 0.35})`;
          ctx.fillRect(sx - sz * 0.5, sy - sz * 0.35, sz, sz * 0.7);
          ctx.fillRect(bx - sz * 0.5, by - sz * 0.35, sz, sz * 0.7);
        }
      }

      // Secondary slender golden orbital ring (counter-rotating)
      const r2 = radius * 1.18;
      ctx.beginPath();
      for (let i = 0; i <= 72; i++) {
        const a = (i / 72) * Math.PI * 2 - spin * 0.6;
        let p = { x: Math.cos(a) * r2, y: 0, z: Math.sin(a) * r2 };
        p = rotZ(rotX(p, tiltX - 0.36), -tiltZ * 1.4);
        const q = project(p, fov, cx, cy * 0.86);
        if (i === 0) ctx.moveTo(q.x, q.y);
        else ctx.lineTo(q.x, q.y);
      }
      ctx.strokeStyle = `rgba(${GOLD_RGB}, 0.15)`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    function drawDustMotes(cx, cy, time) {
      const fov = 780;
      for (const m of motes) {
        const driftY = ((m.y - time * m.speed * 18) % 1100 + 1100) % 1100 - 550;
        const driftX = m.x + Math.sin(time * 0.32 + m.phase) * 24;
        const p = rotY({ x: driftX, y: driftY, z: m.z }, smoothMX * 0.12);
        const q = project(p, fov, cx, cy);
        if (q.x < -40 || q.x > width + 40 || q.y < -40 || q.y > height + 40) continue;

        const pulse = 0.55 + Math.sin(time * 1.2 + m.phase) * 0.4;
        const rad = Math.max(0.7, m.r * q.scale);
        const a = (m.bright ? 0.42 : 0.22) * pulse * Math.min(1, q.scale);

        if (rad > 2.4) {
          const g = ctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, rad * 2.4);
          g.addColorStop(0, `rgba(${CREAM_RGB}, ${a.toFixed(3)})`);
          g.addColorStop(0.5, `rgba(${GOLD_RGB}, ${(a * 0.42).toFixed(3)})`);
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(q.x, q.y, rad * 2.4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(${CREAM_RGB}, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(q.x, q.y, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function render() {
      smoothMX += (mouseX - smoothMX) * 0.06;
      smoothMY += (mouseY - smoothMY) * 0.06;

      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.5;

      drawProjectorBeams(cx, cy, t);
      drawApertureIris(cx, cy, t);
      draw3DFilmRing(cx, cy, t);
      drawDustMotes(cx, cy, t);

      if (!paused) {
        t += 0.016;
        rafId = requestAnimationFrame(render);
      }
    }

    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => {
      scrollFactor = Math.min(1, window.scrollY / Math.max(500, window.innerHeight));
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    resize();
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      paused = true;
      render();
    } else {
      rafId = requestAnimationFrame(render);
    }

    return {
      setPaused(isPaused) {
        paused = isPaused;
        if (paused && rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        } else if (!paused && !rafId) {
          rafId = requestAnimationFrame(render);
        }
      }
    };
  }

  /* ── 2. BESPOKE 3D DIORAMA SCENES FOR EACH OF THE 5 SERVICES ──────── */
  function drawServiceFrame(ctx, type, w, h, t) {
    ctx.clearRect(0, 0, w, h);
    const cx = w * 0.52;
    const cy = h * 0.52;

    // Warm base stage glow
    const bg = ctx.createRadialGradient(cx, cy, 8, cx, cy, Math.max(w, h) * 0.65);
    bg.addColorStop(0, 'rgba(235, 185, 73, 0.16)');
    bg.addColorStop(0.5, 'rgba(130, 88, 22, 0.05)');
    bg.addColorStop(1, 'rgba(7, 6, 5, 0)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const fov = 420;

    if (type === 'cinema') {
      // 3D Anamorphic Cinema Lens barrel rings + golden flare streak
      const rings = 7;
      for (let r = 0; r < rings; r++) {
        const z = -65 + r * 22;
        const rad = 52 - r * 3.2;
        ctx.beginPath();
        for (let i = 0; i <= 40; i++) {
          const a = (i / 40) * Math.PI * 2 + t * 0.45 * (r % 2 === 0 ? 1 : -1);
          const p = rotY(rotX({ x: Math.cos(a) * rad, y: Math.sin(a) * rad, z }, 0.3 + Math.sin(t * 0.5) * 0.14), -0.45 + Math.cos(t * 0.4) * 0.18);
          const q = project(p, fov, cx, cy);
          if (i === 0) ctx.moveTo(q.x, q.y);
          else ctx.lineTo(q.x, q.y);
        }
        ctx.strokeStyle = `rgba(${r === 0 || r === 6 ? CREAM_RGB : GOLD_RGB}, ${(0.18 + (r / rings) * 0.48).toFixed(2)})`;
        ctx.lineWidth = r === 2 || r === 5 ? 2 : 1.1;
        ctx.stroke();
      }
      // Subtle anamorphic golden horizontal lens flare
      const flareW = 140 + Math.sin(t * 1.4) * 26;
      const fg = ctx.createLinearGradient(cx - flareW, cy, cx + flareW, cy);
      fg.addColorStop(0, 'rgba(0,0,0,0)');
      fg.addColorStop(0.5, `rgba(${CREAM_RGB}, 0.52)`);
      fg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = fg;
      ctx.fillRect(cx - flareW, cy - 1.5, flareW * 2, 3);
      // Floating mini 3D film strip arc
      ctx.beginPath();
      for (let i = -8; i <= 8; i++) {
        const a = i * 0.16 + t * 0.35;
        const p = rotY({ x: Math.sin(a) * 112, y: 18 + Math.cos(a) * 16, z: Math.cos(a) * 60 }, 0.3);
        const q = project(p, fov, cx, cy);
        ctx.fillStyle = `rgba(${GOLD_RGB}, 0.32)`;
        ctx.fillRect(q.x - 4, q.y - 6, 8, 12);
      }
    } else if (type === 'documentary') {
      // Sweeping golden film projector cone + dual rotating film reels
      ctx.save();
      const cone = ctx.createLinearGradient(cx - 56, cy, w, cy);
      cone.addColorStop(0, `rgba(${CREAM_RGB}, 0.32)`);
      cone.addColorStop(0.55, `rgba(${GOLD_RGB}, 0.10)`);
      cone.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = cone;
      ctx.beginPath();
      ctx.moveTo(cx - 48, cy - 6);
      ctx.lineTo(w + 20, cy - 68);
      ctx.lineTo(w + 20, cy + 68);
      ctx.lineTo(cx - 48, cy + 6);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      const drawReel = (ox, oy, rad, speed) => {
        ctx.save();
        ctx.translate(ox, oy);
        ctx.rotate(t * speed);
        ctx.beginPath();
        ctx.arc(0, 0, rad, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${GOLD_RGB}, 0.72)`;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, rad * 0.32, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          ctx.beginPath();
          ctx.arc(Math.cos(a) * rad * 0.64, Math.sin(a) * rad * 0.64, rad * 0.16, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${GOLD_RGB}, 0.25)`;
          ctx.fill();
          ctx.strokeStyle = `rgba(${CREAM_RGB}, 0.45)`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        ctx.restore();
      };
      drawReel(cx - 72, cy - 18, 28, 0.75);
      drawReel(cx - 26, cy - 28, 21, -1.05);

      // Floating documentary frame cards drifting in beam
      for (let i = 0; i < 3; i++) {
        const x = cx + 22 + ((i * 54 + t * 24) % 140);
        const y = cy + Math.sin(t + i * 2) * 14;
        ctx.strokeStyle = `rgba(${CREAM_RGB}, ${(0.18 + (i === 1 ? 0.26 : 0.08)).toFixed(2)})`;
        ctx.lineWidth = 1.2;
        ctx.strokeRect(x, y - 16, 36, 26);
      }
    } else if (type === 'product') {
      // 3D Luxury Turntable Pedestal + Rotating Faceted Gold Prism Bottle
      const tilt = 0.48;
      // Glowing studio ring pedestal
      for (let r = 0; r < 3; r++) {
        const rad = 52 + r * 20;
        ctx.beginPath();
        for (let i = 0; i <= 48; i++) {
          const a = (i / 48) * Math.PI * 2;
          const p = rotX({ x: Math.cos(a) * rad, y: 40 + r * 6, z: Math.sin(a) * rad }, tilt);
          const q = project(p, fov, cx, cy);
          if (i === 0) ctx.moveTo(q.x, q.y);
          else ctx.lineTo(q.x, q.y);
        }
        ctx.strokeStyle = `rgba(${GOLD_RGB}, ${(0.52 - r * 0.14).toFixed(2)})`;
        ctx.lineWidth = r === 0 ? 1.8 : 1;
        ctx.stroke();
      }
      // Rotating 3D octahedron/prism luxury bottle silhouette
      const spin = t * 0.7;
      const verts = [
        { x: 0, y: -56, z: 0 },
        { x: -24, y: -26, z: -24 },
        { x: 24, y: -26, z: -24 },
        { x: 24, y: -26, z: 24 },
        { x: -24, y: -26, z: 24 },
        { x: -30, y: 32, z: -30 },
        { x: 30, y: 32, z: -30 },
        { x: 30, y: 32, z: 30 },
        { x: -30, y: 32, z: 30 }
      ].map((v) => project(rotX(rotY(v, spin), 0.24), fov, cx, cy - 6));

      const edges = [
        [0,1],[0,2],[0,3],[0,4],
        [1,2],[2,3],[3,4],[4,1],
        [5,6],[6,7],[7,8],[8,5],
        [1,5],[2,6],[3,7],[4,8]
      ];
      ctx.beginPath();
      for (const [a, b] of edges) {
        ctx.moveTo(verts[a].x, verts[a].y);
        ctx.lineTo(verts[b].x, verts[b].y);
      }
      ctx.strokeStyle = `rgba(${CREAM_RGB}, 0.75)`;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Orbiting softbox rim-light spark
      const lx = cx + Math.cos(t * 1.1) * 86;
      const ly = cy - 16 + Math.sin(t * 1.1) * 26;
      const lg = ctx.createRadialGradient(lx, ly, 0, lx, ly, 24);
      lg.addColorStop(0, `rgba(${CREAM_RGB}, 0.85)`);
      lg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(lx, ly, 24, 0, Math.PI * 2);
      ctx.fill();
    } else if (type === 'events') {
      // Grand Stage Chandelier Arcs + Rising Golden Bokeh Lanterns
      for (let i = 0; i < 3; i++) {
        const yOff = -42 + i * 20;
        const rad = 64 - i * 16;
        ctx.beginPath();
        for (let j = 0; j <= 36; j++) {
          const a = (j / 36) * Math.PI * 2 + t * 0.2 * (i + 1);
          const p = rotX({ x: Math.cos(a) * rad, y: yOff, z: Math.sin(a) * rad }, 0.36);
          const q = project(p, fov, cx, cy);
          if (j === 0) ctx.moveTo(q.x, q.y);
          else ctx.lineTo(q.x, q.y);
        }
        ctx.strokeStyle = `rgba(${GOLD_RGB}, ${(0.45 - i * 0.08).toFixed(2)})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
      // Rising warm amber celebration bokeh lights
      for (let i = 0; i < 22; i++) {
        const phase = i * 1.37;
        const px = cx + Math.sin(phase * 3.1 + t * 0.4) * (95 + (i % 4) * 22);
        const py = h - ((t * (16 + (i % 5) * 6) + i * 27) % (h + 30));
        const r = 3 + (i % 4) * 2.8;
        const g = ctx.createRadialGradient(px, py, 0, px, py, r * 2);
        g.addColorStop(0, `rgba(${CREAM_RGB}, 0.65)`);
        g.addColorStop(0.5, `rgba(${GOLD_RGB}, 0.22)`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, r * 2, 0, Math.PI * 2);
        ctx.fill();
      }
      // Delicate golden star glint at apex
      const starPulse = 1 + Math.sin(t * 2.2) * 0.22;
      ctx.strokeStyle = `rgba(${CREAM_RGB}, 0.85)`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx - 12 * starPulse, cy - 42);
      ctx.lineTo(cx + 12 * starPulse, cy - 42);
      ctx.moveTo(cx, cy - 54 * starPulse);
      ctx.lineTo(cx, cy - 30);
      ctx.stroke();
    } else if (type === 'marketing') {
      // 3D Ascending Golden Growth Pillars & Audience Pulse Rings
      const bars = 6;
      const startX = cx - 84;
      const basePts = [];
      for (let i = 0; i < bars; i++) {
        const bh = 22 + i * 15 + Math.sin(t * 1.6 + i * 0.7) * 8;
        const bx = startX + i * 32;
        const by = cy + 48;
        const gr = ctx.createLinearGradient(bx, by - bh, bx, by);
        gr.addColorStop(0, `rgba(${CREAM_RGB}, 0.88)`);
        gr.addColorStop(0.4, `rgba(${GOLD_RGB}, 0.48)`);
        gr.addColorStop(1, `rgba(${AMBER_RGB}, 0.12)`);
        ctx.fillStyle = gr;
        ctx.fillRect(bx - 8, by - bh, 16, bh);
        ctx.strokeStyle = `rgba(${CREAM_RGB}, 0.55)`;
        ctx.lineWidth = 1;
        ctx.strokeRect(bx - 8, by - bh, 16, bh);
        basePts.push({ x: bx, y: by - bh - 10 });
      }
      // Crisp trend trajectory curve connecting peaks
      ctx.beginPath();
      basePts.forEach((p, idx) => {
        if (idx === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.strokeStyle = `rgba(${CREAM_RGB}, 0.9)`;
      ctx.lineWidth = 2;
      ctx.stroke();
      for (const p of basePts) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${GOLD_RGB}, 1)`;
        ctx.fill();
      }
      // Expanding audience signal pulse
      const pr = 18 + ((t * 36) % 72);
      const pa = Math.max(0, 1 - pr / 90) * 0.45;
      ctx.beginPath();
      ctx.arc(basePts[bars - 1].x, basePts[bars - 1].y, pr, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${GOLD_RGB}, ${pa.toFixed(2)})`;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
  }

  function createServiceSceneManager() {
    const entries = [];
    let rafId = null;
    let paused = false;
    let t = 0;

    function register(canvas, type) {
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      entries.push({ canvas, ctx, type, w: 0, h: 0 });
      sizeEntry(entries[entries.length - 1]);
    }

    function sizeEntry(entry) {
      const rect = entry.canvas.getBoundingClientRect();
      const w = Math.max(200, Math.round(rect.width || 380));
      const h = Math.max(120, Math.round(rect.height || 196));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      entry.w = w;
      entry.h = h;
      entry.canvas.width = Math.round(w * dpr);
      entry.canvas.height = Math.round(h * dpr);
      entry.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function resizeAll() {
      entries.forEach(sizeEntry);
    }

    function tick() {
      for (const e of entries) {
        if (e.canvas.offsetParent !== null) {
          drawServiceFrame(e.ctx, e.type, e.w, e.h, t);
        }
      }
      if (!paused) {
        t += 0.018;
        rafId = requestAnimationFrame(tick);
      }
    }

    window.addEventListener('resize', resizeAll);
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      paused = true;
      t = 1.2;
    }

    return {
      register,
      resizeAll,
      start() {
        resizeAll();
        if (paused) tick();
        else if (!rafId) rafId = requestAnimationFrame(tick);
      },
      setPaused(isPaused) {
        paused = isPaused;
        if (paused && rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        } else if (!paused && !rafId) {
          rafId = requestAnimationFrame(tick);
        }
      }
    };
  }

  global.Cinema3D = {
    createHeroCinema3D,
    createServiceSceneManager
  };
})(window);
