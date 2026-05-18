import React, { useEffect, useRef } from 'react';

const Hero = () => {
  const decoRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (decoRef.current) {
        const xp = (e.clientX / window.innerWidth - 0.5) * 20;
        const yp = (e.clientY / window.innerHeight - 0.5) * 20;
        decoRef.current.style.transform = `translateY(-50%) translate(${xp}px, ${yp}px)`;
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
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
      <div className="hero-eyebrow">Available for opportunities · Maharashtra, India</div>
      <h1 className="hero-name">Sid<em>dhi</em><br />Bhosale</h1>
      <p className="hero-role">MERN Stack Developer & Designer — crafting full-stack experiences with purpose, precision, and a little poetry.</p>
      
      <div className="hero-cta">
        <a href="#projects" className="btn-primary" onClick={(e) => handleScrollTo(e, 'projects')}>
          <span>View My Work</span>
        </a>
        <a href="#contact" className="btn-ghost" onClick={(e) => handleScrollTo(e, 'contact')}>
          Get in touch
        </a>
      </div>

      <div className="hero-scroll-indicator">
        <div className="scroll-line"></div>
        <span className="scroll-text">Scroll</span>
      </div>

      {/* SVG geometric background decoration */}
      <svg ref={decoRef} className="hero-deco" viewBox="0 0 600 800" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="300" cy="400" r="280" stroke="#c8a96e" strokeWidth="0.5" opacity="0.15" />
        <circle cx="300" cy="400" r="200" stroke="#c8a96e" strokeWidth="0.5" opacity="0.12" />
        <circle cx="300" cy="400" r="120" stroke="#c8a96e" strokeWidth="0.5" opacity="0.1" />
        <line x1="20" y1="400" x2="580" y2="400" stroke="#c8a96e" strokeWidth="0.4" opacity="0.08" />
        <line x1="300" y1="20" x2="300" y2="780" stroke="#c8a96e" strokeWidth="0.4" opacity="0.08" />
        <line x1="102" y1="102" x2="498" y2="498" stroke="#c8a96e" strokeWidth="0.4" opacity="0.06" />
        <line x1="498" y1="102" x2="102" y2="498" stroke="#c8a96e" strokeWidth="0.4" opacity="0.06" />
        <rect x="100" y="100" width="400" height="600" stroke="#c8a96e" strokeWidth="0.4" opacity="0.06" />
        <polygon points="300,120 540,480 60,480" stroke="#c8a96e" strokeWidth="0.4" fill="none" opacity="0.07" />
        <circle cx="300" cy="400" r="6" fill="#c8a96e" opacity="0.4" />
        <circle cx="300" cy="120" r="3" fill="#c8a96e" opacity="0.3" />
        <circle cx="580" cy="400" r="3" fill="#c8a96e" opacity="0.3" />
        <circle cx="20" cy="400" r="3" fill="#c8a96e" opacity="0.3" />
        <circle cx="300" cy="680" r="3" fill="#c8a96e" opacity="0.3" />
        <text x="340" y="395" fill="#c8a96e" opacity="0.2" fontSize="9" fontFamily="monospace" letterSpacing="2">origin</text>
      </svg>
    </section>
  );
};

export default Hero;
