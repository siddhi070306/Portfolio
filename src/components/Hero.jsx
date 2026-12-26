import { useEffect, useRef, useState } from 'react';

const marqueeItems = [
  'Full-Stack Development',
  'React · Node.js · Express · MongoDB',
  'Python · FastAPI · RAG Systems',
  'Real-Time Socket.io Engines',
  'Solidity · Smart Contracts',
  '2nd Place · HackWave 3.0',
  'Top 10 · Build for Good',
  'GDGC Web Dev Lead'
];

const recruiterMetrics = [
  { val: '2nd', label: 'HackWave 3.0', sub: '₹25K Prize' },
  { val: 'Top 10', label: 'Build for Good', sub: 'Karnataka' },
  { val: '10+', label: 'Hackathons', sub: 'Shipped' },
  { val: '20+', label: 'Devs Mentored', sub: 'GDGC Lead' }
];

const Hero = () => {
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    const email = 'siddhib06@gmail.com';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const ctx = canvas.getContext('2d');
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let W = 0;
    let H = 0;
    let radius = 0;
    let animId;
    let time = 0;

    // Smoothed mouse coords relative to stage center (-1..1)
    let targetMX = 0;
    let targetMY = 0;
    let mx = 0;
    let my = 0;
    let pointerX = -9999;
    let pointerY = -9999;

    // Generate Fibonacci sphere points (even organic distribution)
    const COUNT = 300;
    const basePoints = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < COUNT; i++) {
      const y = 1 - (i / (COUNT - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      basePoints.push({
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
        size: 1 + (i % 5 === 0 ? 1.3 : Math.random() * 0.8),
        gold: i % 3 === 0,
        phase: Math.random() * Math.PI * 2,
        // Per-particle displacement for smooth cursor ripple
        ox: 0,
        oy: 0
      });
    }

    // Tilted astrolabe rings
    const rings = [
      { rx: 1.18, ry: 0.34, rotZ: -0.35, speed: 0.32, alpha: 0.32, dotOffset: 0 },
      { rx: 1.28, ry: 0.28, rotZ: 0.58, speed: -0.22, alpha: 0.2, dotOffset: 2.1 },
      { rx: 1.06, ry: 0.96, rotZ: 0.12, speed: 0.14, alpha: 0.12, dotOffset: 4.3 }
    ];

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      W = Math.max(260, Math.round(rect.width));
      H = Math.max(260, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = W + 'px';
      canvas.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      radius = Math.min(W, H) * 0.33;
    };

    const handleMouseMove = (e) => {
      const rect = stage.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
      targetMX = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth - 0.5) * 2));
      targetMY = Math.max(-1, Math.min(1, (e.clientY / window.innerHeight - 0.5) * 2));
    };

    const handleMouseLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
    };

    const drawRing = (cx, cy, ring, t) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ring.rotZ + my * 0.08);
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * ring.rx, radius * ring.ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(200, 169, 110, ${ring.alpha})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Orbiting luminous node
      const angle = t * ring.speed + ring.dotOffset;
      const dx = Math.cos(angle) * radius * ring.rx;
      const dy = Math.sin(angle) * radius * ring.ry;

      const glow = ctx.createRadialGradient(dx, dy, 0, dx, dy, 12);
      glow.addColorStop(0, 'rgba(232, 201, 142, 0.95)');
      glow.addColorStop(0.4, 'rgba(200, 169, 110, 0.3)');
      glow.addColorStop(1, 'rgba(200, 169, 110, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(dx, dy, 12, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#f0ece3';
      ctx.beginPath();
      ctx.arc(dx, dy, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      if (!prefersReduced) time += 0.012;

      mx += (targetMX - mx) * 0.05;
      my += (targetMY - my) * 0.05;

      const cx = W / 2;
      const cy = H / 2;

      ctx.clearRect(0, 0, W, H);

      // Soft ambient golden core glow
      const coreGlow = ctx.createRadialGradient(cx, cy, radius * 0.05, cx, cy, radius * 1.45);
      coreGlow.addColorStop(0, 'rgba(200, 169, 110, 0.16)');
      coreGlow.addColorStop(0.45, 'rgba(200, 169, 110, 0.05)');
      coreGlow.addColorStop(1, 'rgba(14, 13, 11, 0)');
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.45, 0, Math.PI * 2);
      ctx.fill();

      // Back orbital rings
      drawRing(cx, cy, rings[2], time);
      drawRing(cx, cy, rings[1], time);

      // 3D rotation angles influenced by mouse
      const rotY = time * 0.36 + mx * 0.65;
      const rotX = 0.28 + Math.sin(time * 0.25) * 0.12 + my * 0.45;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const projected = [];
      const perspective = 3.2;

      for (let i = 0; i < basePoints.length; i++) {
        const p = basePoints[i];
        // Gentle breathing wave
        const breathe = 1 + Math.sin(time * 1.4 + p.phase) * 0.035;

        // Rotate around Y
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        // Rotate around X
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        const scale = perspective / (perspective - z2);
        let sx = cx + x1 * radius * breathe * scale;
        let sy = cy + y2 * radius * breathe * scale;

        // Magnetic repulsion around pointer
        const dx = sx - pointerX;
        const dy = sy - pointerY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const repelR = 115;

        if (dist < repelR && dist > 0.1) {
          const force = (1 - dist / repelR) * 26;
          p.ox += ((dx / dist) * force - p.ox) * 0.18;
          p.oy += ((dy / dist) * force - p.oy) * 0.18;
        } else {
          p.ox *= 0.88;
          p.oy *= 0.88;
        }

        sx += p.ox;
        sy += p.oy;

        projected.push({
          x: sx,
          y: sy,
          z: z2,
          scale,
          size: p.size,
          gold: p.gold
        });
      }

      // Draw crisp constellation lines between nearby front-facing dots
      ctx.lineWidth = 0.65;
      const maxLinkDist = radius * 0.27;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        if (a.z < -0.15) continue;
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          if (b.z < -0.15) continue;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < maxLinkDist * maxLinkDist) {
            const d = Math.sqrt(d2);
            const depthBoost = ((a.z + b.z) * 0.5 + 1) * 0.5;
            const alpha = (1 - d / maxLinkDist) * 0.22 * depthBoost;
            ctx.strokeStyle = `rgba(200, 169, 110, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Sort back-to-front for natural depth
      projected.sort((a, b) => a.z - b.z);

      // Draw glowing particles
      for (let i = 0; i < projected.length; i++) {
        const pt = projected[i];
        const depth = (pt.z + 1) * 0.5; // 0 (back) -> 1 (front)
        const alpha = 0.14 + depth * 0.82;
        const r = pt.size * pt.scale * (0.55 + depth * 0.55);

        if (pt.gold) {
          ctx.fillStyle = `rgba(232, 201, 142, ${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(240, 236, 227, ${(alpha * 0.85).toFixed(3)})`;
        }
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Subtle center core star
      const pulse = 0.85 + Math.sin(time * 2.2) * 0.15;
      const starGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 0.18 * pulse);
      starGrad.addColorStop(0, 'rgba(232, 201, 142, 0.42)');
      starGrad.addColorStop(0.5, 'rgba(200, 169, 110, 0.08)');
      starGrad.addColorStop(1, 'rgba(200, 169, 110, 0)');
      ctx.fillStyle = starGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 0.18 * pulse, 0, Math.PI * 2);
      ctx.fill();

      // Front primary astrolabe ring
      drawRing(cx, cy, rings[0], time);

      animId = requestAnimationFrame(render);
    };

    resize();
    render();

    window.addEventListener('resize', resize);
    document.addEventListener('mousemove', handleMouseMove);
    stage.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('mousemove', handleMouseMove);
      stage.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero">
      <div className="hero-grid">
        {/* Left Column: Identity & Recruiter-Focused Value Prop */}
        <div className="hero-left">
          <div className="hero-eyebrow">
            <span className="hero-status-dot" aria-hidden="true"></span>
            Open to Internships &amp; SDE Roles · B.E. CSE &rsquo;28
          </div>

          <h1 className="hero-name">
            Sid<em>dhi</em><br />Bhosale
          </h1>

          <p className="hero-role">
            <strong>Full-Stack Developer</strong> building end-to-end web, real-time &amp; AI-powered applications with <strong>React, Node.js, Python &amp; MongoDB</strong> — 2× Hackathon Finalist &amp; GDGC Web Dev Lead.
          </p>

          <div className="hero-cta">
            <a href="#projects" className="btn-primary" onClick={(e) => handleScrollTo(e, 'projects')}>
              <span>View Projects</span>
            </a>
            <a href="/Resume.pdf" download="Siddhi_Bhosale_Resume.pdf" className="btn-outline-gold">
              <span>Download Resume ↓</span>
            </a>
            <a href="#contact" className="btn-ghost" onClick={(e) => handleScrollTo(e, 'contact')}>
              Hire Me
            </a>
          </div>

          {/* At-a-glance Recruiter Proof Strip */}
          <div className="hero-metrics">
            {recruiterMetrics.map((m, idx) => (
              <div key={idx} className="hero-metric">
                <span className="hero-metric-val">{m.val}</span>
                <span className="hero-metric-lbl">{m.label}</span>
                <span className="hero-metric-sub">{m.sub}</span>
              </div>
            ))}
          </div>

          <div className="hero-socials">
            <a href="https://github.com/siddhi070306" target="_blank" rel="noopener noreferrer" className="hero-social-link">
              GitHub ↗
            </a>
            <a href="https://www.linkedin.com/in/siddhi--bhosale" target="_blank" rel="noopener noreferrer" className="hero-social-link">
              LinkedIn ↗
            </a>
            <button type="button" className="hero-social-link hero-copy-btn" onClick={handleCopyEmail}>
              {copied ? 'Email Copied ✓' : 'siddhib06@gmail.com'}
            </button>
          </div>
        </div>

        {/* Right Column: Interactive 3D Golden Particle Sphere & Astrolabe */}
        <div className="hero-right">
          <div ref={stageRef} className="hero-orb-stage">
            <canvas ref={canvasRef} className="hero-orb-canvas" aria-label="Interactive golden particle sphere"></canvas>

            <a
              href="#achievements"
              className="hero-float-chip chip-1"
              onClick={(e) => handleScrollTo(e, 'achievements')}
            >
              <span className="chip-dot"></span>
              <span className="chip-strong">₹25,000</span>
              <span className="chip-sub">HackWave 3.0 · 2nd</span>
            </a>

            <a
              href="#achievements"
              className="hero-float-chip chip-2"
              onClick={(e) => handleScrollTo(e, 'achievements')}
            >
              <span className="chip-dot"></span>
              <span className="chip-strong">Top 10</span>
              <span className="chip-sub">Build for Good</span>
            </a>

            <a
              href="#achievements"
              className="hero-float-chip chip-3"
              onClick={(e) => handleScrollTo(e, 'achievements')}
            >
              <span className="chip-dot"></span>
              <span className="chip-strong">GDGC Lead</span>
              <span className="chip-sub">20+ Mentored</span>
            </a>

            <span className="hero-orb-hint">Move cursor to interact</span>
          </div>
        </div>
      </div>

      {/* Kinetic Ticker Bar */}
      <div className="hero-marquee-wrap" aria-hidden="true">
        <div className="hero-marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span key={idx} className="hero-marquee-item">
              {item} <span className="hero-marquee-star">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
