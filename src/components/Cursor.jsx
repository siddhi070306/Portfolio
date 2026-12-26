import React, { useEffect } from 'react';

const Cursor = () => {
  useEffect(() => {
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    
    if (!dot || !ring) return;

    let mx = 0;
    let my = 0;
    let rx = 0;
    let ry = 0;
    let isUnmounted = false;

    // Track real mouse coordinates
    const handleMouseMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = mx + 'px';
      dot.style.top = my + 'px';
    };

    document.addEventListener('mousemove', handleMouseMove);

    // Smooth follower lerping loop
    const loop = () => {
      if (isUnmounted) return;
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring.style.left = rx + 'px';
      ring.style.top = ry + 'px';
      requestAnimationFrame(loop);
    };
    loop();

    // Hover triggers for elements
    const handleMouseEnter = () => document.body.classList.add('hovering');
    const handleMouseLeave = () => document.body.classList.remove('hovering');

    const handleInvertEnter = () => {
      document.body.classList.add('hovering-invert');
      document.body.classList.add('hovering');
    };
    const handleInvertLeave = () => {
      document.body.classList.remove('hovering-invert');
      document.body.classList.remove('hovering');
    };

    const hoverables = document.querySelectorAll('a, button, .project-item, .ach-spotlight-media-wrap, .ach-tl-item, .skill-cat, .stat-box, .hero-float-chip');
    hoverables.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    const invertibles = document.querySelectorAll('.hero-name, .hero-name em, strong, em, .section-title, .section-title em');
    invertibles.forEach(el => {
      el.addEventListener('mouseenter', handleInvertEnter);
      el.addEventListener('mouseleave', handleInvertLeave);
    });

    // Cleanup listeners
    return () => {
      isUnmounted = true;
      document.removeEventListener('mousemove', handleMouseMove);
      hoverables.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
      invertibles.forEach(el => {
        el.removeEventListener('mouseenter', handleInvertEnter);
        el.removeEventListener('mouseleave', handleInvertLeave);
      });
      document.body.classList.remove('hovering');
      document.body.classList.remove('hovering-invert');
    };
  }, []);

  return (
    <div id="cursor">
      <div id="cursor-dot"></div>
      <div id="cursor-ring"></div>
    </div>
  );
};

export default Cursor;
