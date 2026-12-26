import React, { useEffect, useRef } from 'react';

const Footer = () => {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext('2d');

    const DOT_SPACING = 12;   /* px spacing in grid - lowered for high point density */
    const DOT_R       = 1.5;  /* base dot radius */
    const REPEL_R     = 100;  /* mouse repulsion radius */
    const REPEL_STR   = 8;    /* repulsion force strength */
    const SPRING      = 0.08; /* spring stiffness - snappier response */
    const DAMP        = 0.82; /* velocity damping - smooth swarming fly path */

    let W, H, cols, rows;
    let mouseX = -9999, mouseY = -9999;
    let mode = 'grid'; /* 'grid' | 'text' */
    let animFrame;
    let dots = [];

    // Build coordinate grid with a slight organic jitter
    const buildGrid = () => {
      const rect = wrap.getBoundingClientRect();
      W = Math.round(rect.width) || window.innerWidth;
      H = Math.round(rect.height) || 300;
      canvas.width = W;
      canvas.height = H;
      canvas.style.width = W + 'px';
      canvas.style.height = H + 'px';

      const SPACING = DOT_SPACING;
      cols = Math.floor(W / SPACING);
      rows = Math.floor(H / SPACING);
      const offX = (W - (cols - 1) * SPACING) / 2;
      const offY = (H - (rows - 1) * SPACING) / 2;

      dots = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const hx = offX + c * SPACING;
          const hy = offY + r * SPACING;
          
          // Inject minor coordinate noise for grainy, tactile texture
          const jitterX = (Math.random() - 0.5) * 2.2;
          const jitterY = (Math.random() - 0.5) * 2.2;

          dots.push({
            hx: hx + jitterX,
            hy: hy + jitterY,
            x: hx + jitterX,
            y: hy + jitterY,
            tx: hx + jitterX,
            ty: hy + jitterY,
            vx: 0, vy: 0,
            alpha: 0.35 + Math.random() * 0.25,
            targetAlpha: 0.35 + Math.random() * 0.25,
            inText: false
          });
        }
      }
    };

    // Vector drawing utility for brand outline symbols
    const drawIconPath = (oc, word, x, y, size) => {
      oc.save();
      oc.translate(x, y);
      oc.strokeStyle = '#fff';
      oc.fillStyle = '#fff';
      oc.lineWidth = Math.max(2.5, size * 0.06);
      oc.lineCap = 'round';
      oc.lineJoin = 'round';

      if (word === 'EMAIL') {
        // Envelope Outline
        oc.beginPath();
        oc.rect(0, size * 0.15, size, size * 0.7);
        oc.stroke();
        // Envelope Flap
        oc.beginPath();
        oc.moveTo(0, size * 0.15);
        oc.lineTo(size / 2, size * 0.52);
        oc.lineTo(size, size * 0.15);
        oc.stroke();
      } 
      else if (word === 'GITHUB') {
        // Octocat circular head and ears outline
        oc.beginPath();
        oc.arc(size / 2, size / 2, size / 2 - 2, 0, Math.PI * 2);
        oc.stroke();

        // Inner silhouette head and ears
        oc.fillStyle = '#fff';
        oc.beginPath();
        oc.arc(size / 2, size / 2 + 2, size * 0.24, 0, Math.PI * 2);
        oc.fill();

        // Left ear
        oc.beginPath();
        oc.moveTo(size * 0.38, size * 0.45);
        oc.lineTo(size * 0.32, size * 0.28);
        oc.lineTo(size * 0.46, size * 0.38);
        oc.fill();

        // Right ear
        oc.beginPath();
        oc.moveTo(size * 0.62, size * 0.45);
        oc.lineTo(size * 0.68, size * 0.28);
        oc.lineTo(size * 0.54, size * 0.38);
        oc.fill();
      } 
      else if (word === 'LINKEDIN') {
        // Rounded Square with "in" typography
        oc.beginPath();
        oc.roundRect(0, 0, size, size, size * 0.15);
        oc.stroke();

        oc.font = `bold ${size * 0.72}px 'Syne', sans-serif`;
        oc.textAlign = 'center';
        oc.textBaseline = 'middle';
        oc.fillText('in', size / 2, size / 2 - size * 0.05);
      } 
      else if (word === 'TWITTER') {
        // Modern X silhouette
        oc.beginPath();
        oc.moveTo(0, 0);
        oc.lineTo(size * 0.42, size * 0.46);
        oc.lineTo(0, size);
        oc.stroke();

        oc.beginPath();
        oc.moveTo(size, 0);
        oc.lineTo(size * 0.58, size * 0.46);
        oc.lineTo(size, size);
        oc.stroke();

        oc.beginPath();
        oc.moveTo(size * 0.36, size * 0.46);
        oc.lineTo(size * 0.64, size * 0.46);
        oc.stroke();
      } 
      else {
        // Navigation items (SIDDHI, ABOUT, WORK, SKILLS, CONTACT):
        // Render beautiful 4-point geometric compass star
        oc.beginPath();
        oc.moveTo(size / 2, 0);
        oc.quadraticCurveTo(size / 2, size / 2, size, size / 2);
        oc.quadraticCurveTo(size / 2, size / 2, size / 2, size);
        oc.quadraticCurveTo(size / 2, size / 2, 0, size / 2);
        oc.quadraticCurveTo(size / 2, size / 2, size / 2, 0);
        oc.stroke();
        oc.fill();
      }

      oc.restore();
    };

    // Draw typography and symbols to offscreen buffer
    const drawOffscreen = (oc, word) => {
      oc.clearRect(0, 0, W, H);

      let fs = H * 0.55; /* Base font size relative to container height */
      oc.font = `800 ${fs}px 'Syne', sans-serif`;
      let tw = oc.measureText(word).width;

      let iconSize = fs * 0.85;
      let spacing = fs * 0.35;
      let totalW = tw + spacing + iconSize;

      // Adjust text scale if group bounds exceed viewport margins
      if (totalW > W * 0.92) {
        const scale = (W * 0.92) / totalW;
        fs *= scale;
        iconSize *= scale;
        spacing *= scale;
        oc.font = `800 ${fs}px 'Syne', sans-serif`;
        tw = oc.measureText(word).width;
        totalW = tw + spacing + iconSize;
      }

      const startX = (W - totalW) / 2;
      const textY = H / 2;
      const iconX = startX + tw + spacing;
      const iconY = H / 2 - iconSize / 2;

      // Render crisp headline
      oc.fillStyle = '#fff';
      oc.textAlign = 'left';
      oc.textBaseline = 'middle';
      oc.fillText(word, startX, textY);

      // Render brand icon
      drawIconPath(oc, word, iconX, iconY, iconSize);
    };

    // Collect point coordinates inside vector paths
    const getTextPoints = (word) => {
      const off = document.createElement('canvas');
      off.width = W;
      off.height = H;
      const oc = off.getContext('2d');

      drawOffscreen(oc, word);

      const imgData = oc.getImageData(0, 0, W, H).data;
      const points = [];
      const scanSpacing = 4; /* Sample offset - lower represents higher sharpness */

      for (let y = 0; y < H; y += scanSpacing) {
        for (let x = 0; x < W; x += scanSpacing) {
          const idx = (y * W + x) * 4;
          if (imgData[idx + 3] > 90) {
            // Embed high-frequency jitter coordinates for grainy point-cloud look
            points.push({
              x: x + (Math.random() - 0.5) * 1.5,
              y: y + (Math.random() - 0.5) * 1.5
            });
          }
        }
      }
      return points;
    };

    // Transition particles to target spelling
    const morphToText = (word) => {
      mode = 'text';
      const textPoints = getTextPoints(word);
      if (textPoints.length === 0) return;

      // Shuffle target positions so flight trajectories are swarmed and intersecting
      const shuffledPoints = [...textPoints];
      for (let i = shuffledPoints.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledPoints[i], shuffledPoints[j]] = [shuffledPoints[j], shuffledPoints[i]];
      }

      dots.forEach((d, i) => {
        // Map coordinate arrays (cycle coordinates if pool is larger than scanned set)
        const pt = shuffledPoints[i % shuffledPoints.length];
        
        // Add a secondary fine-grain noise envelope
        const noise = (Math.random() - 0.5) * 1.6;
        d.tx = pt.x + noise;
        d.ty = pt.y + noise;

        d.targetAlpha = 0.92;
        d.inText = true;
      });
    };

    // Restore coordinate spacing back to grid layout
    const morphToGrid = () => {
      mode = 'grid';
      dots.forEach(d => {
        d.tx = d.hx;
        d.ty = d.hy;
        d.targetAlpha = 0.35 + Math.random() * 0.25;
        d.inText = false;
      });
    };

    // Physics spring integration loop
    const tick = () => {
      ctx.clearRect(0, 0, W, H);

      for (const d of dots) {
        const ddx = d.tx - d.x;
        const ddy = d.ty - d.y;
        d.vx += ddx * SPRING;
        d.vy += ddy * SPRING;

        if (mode === 'grid') {
          const mdx = d.x - mouseX;
          const mdy = d.y - mouseY;
          const dist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (dist < REPEL_R && dist > 0) {
            const force = ((REPEL_R - dist) / REPEL_R);
            d.vx += (mdx / dist) * force * REPEL_STR;
            d.vy += (mdy / dist) * force * REPEL_STR;
          }
        }

        d.vx *= DAMP;
        d.vy *= DAMP;
        d.x += d.vx;
        d.y += d.vy;
        d.alpha += (d.targetAlpha - d.alpha) * 0.12;

        ctx.beginPath();
        ctx.arc(d.x, d.y, DOT_R, 0, Math.PI * 2);
        
        if (d.inText) {
          ctx.fillStyle = `rgba(232, 201, 142, ${d.alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(240, 236, 227, ${d.alpha.toFixed(3)})`;
        }
        ctx.fill();
      }

      animFrame = requestAnimationFrame(tick);
    };

    // Bind event listeners
    const handleMouseMove = (e) => {
      const r = wrap.getBoundingClientRect();
      mouseX = e.clientX - r.left;
      mouseY = e.clientY - r.top;
    };
    document.addEventListener('mousemove', handleMouseMove);

    // Bind footer links mouseover behaviors
    const links = document.querySelectorAll('.f-link');
    const enterListeners = [];
    const leaveListeners = [];

    links.forEach((link) => {
      const word = link.dataset.word;
      
      const onEnter = () => { if (word) morphToText(word); };
      const onLeave = () => morphToGrid();
      
      link.addEventListener('mouseenter', onEnter);
      link.addEventListener('mouseleave', onLeave);
      
      enterListeners.push({ element: link, listener: onEnter });
      leaveListeners.push({ element: link, listener: onLeave });
    });

    // Resize triggers debouncing
    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        buildGrid();
        if (mode === 'grid') morphToGrid();
      }, 100);
    };
    window.addEventListener('resize', handleResize);

    // Initialize systems
    buildGrid();
    tick();

    // Clean up timers, events, and frame loop
    return () => {
      cancelAnimationFrame(animFrame);
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimer);

      enterListeners.forEach(item => item.element.removeEventListener('mouseenter', item.listener));
      leaveListeners.forEach(item => item.element.removeEventListener('mouseleave', item.listener));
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
    <footer id="site-footer">
      {/* Particle Canvas wrapper */}
      <div ref={wrapRef} id="pcanvas-wrap">
        <canvas ref={canvasRef} id="pcanvas"></canvas>
      </div>

      {/* Grid layouts */}
      <div id="footer-body">
        <div className="f-col">
          <p className="f-heading">Contact</p>
          <a href="mailto:siddhib06@gmail.com" className="f-link" data-word="EMAIL">
            <span className="f-label">Email</span>
            <span className="f-val">siddhib06@gmail.com</span>
          </a>
          <a href="https://github.com/siddhi070306" className="f-link" target="_blank" rel="noopener noreferrer" data-word="GITHUB">
            <span className="f-label">GitHub</span>
            <span className="f-val">github.com/siddhi070306</span>
          </a>
          <a href="https://www.linkedin.com/in/siddhi--bhosale" className="f-link" target="_blank" rel="noopener noreferrer" data-word="LINKEDIN">
            <span className="f-label">LinkedIn</span>
            <span className="f-val">linkedin.com/in/siddhi--bhosale</span>
          </a>
          <a href="https://x.com/sidd070306" className="f-link" target="_blank" rel="noopener noreferrer" data-word="TWITTER">
            <span className="f-label">Twitter / X</span>
            <span className="f-val">@sidd070306</span>
          </a>
        </div>

        <div className="f-col f-col-nav">
          <p className="f-heading">Navigation</p>
          <a href="#hero" className="f-link f-nav" onClick={(e) => handleScrollTo(e, 'hero')} data-word="SIDDHI">
            <span className="f-label">Home</span>
            <span className="f-arr">↑</span>
          </a>
          <a href="#about" className="f-link f-nav" onClick={(e) => handleScrollTo(e, 'about')} data-word="ABOUT">
            <span className="f-label">About</span>
            <span className="f-arr">↑</span>
          </a>
          <a href="#projects" className="f-link f-nav" onClick={(e) => handleScrollTo(e, 'projects')} data-word="WORK">
            <span className="f-label">Work</span>
            <span className="f-arr">↑</span>
          </a>
          <a href="#achievements" className="f-link f-nav" onClick={(e) => handleScrollTo(e, 'achievements')} data-word="ACHIEVEMENTS">
            <span className="f-label">Achievements</span>
            <span className="f-arr">↑</span>
          </a>
          <a href="#skills" className="f-link f-nav" onClick={(e) => handleScrollTo(e, 'skills')} data-word="SKILLS">
            <span className="f-label">Skills</span>
            <span className="f-arr">↑</span>
          </a>
          <a href="#contact" className="f-link f-nav" onClick={(e) => handleScrollTo(e, 'contact')} data-word="CONTACT">
            <span className="f-label">Contact</span>
            <span className="f-arr">↑</span>
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div id="footer-bar">
        <span>© 2025 Siddhi Bhosale</span>
        <span>Made with <em style={{ color: 'var(--accent)', fontStyle: 'normal' }}>♥</em></span>
      </div>
    </footer>
  );
};

export default Footer;
