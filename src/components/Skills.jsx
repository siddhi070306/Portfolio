import { useEffect, useRef, useState } from 'react';

const Skills = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React.js', val: 95 },
        { name: 'JavaScript (ES6+)', val: 90 },
        { name: 'HTML / CSS', val: 90 },
        { name: 'Tailwind CSS', val: 80 },
        { name: 'Vite / PWA', val: 80 },
        { name: 'Leaflet.js', val: 70 }
      ]
    },
    {
      title: 'Backend & Databases',
      skills: [
        { name: 'Node.js', val: 95 },
        { name: 'Express.js', val: 92 },
        { name: 'MongoDB', val: 90 },
        { name: 'REST APIs', val: 90 },
        { name: 'Python / FastAPI', val: 60 },
        { name: 'Socket.IO', val: 75 }
      ]
    },
    {
      title: 'AI, Web3 & Core Tools',
      skills: [
        { name: 'Git / GitHub', val: 90 },
        { name: 'Postman', val: 85 },
        { name: 'Supabase', val: 80 },
        { name: 'RAG / AI Systems', val: 60 },
        { name: 'Solidity / Web3', val: 72 },
        { name: 'C++ (DSA)', val: 50 }
      ]
    }
  ];

  const extraTools = [
    'Java',
    'Bash / Shell',
    'Vercel',
    'Figma',
    'Smart Contracts',
    'Ethereum',
    'Knowledge Graphs',
    'Multilingual AI'
  ];

  return (
    <section id="skills" ref={sectionRef}>
      <div className="section-num reveal">04 — Skills</div>
      <h2 className="section-title reveal reveal-delay-1">What I <em>work</em> with</h2>
      
      <div className="skills-grid">
        {skillCategories.map((cat, catIdx) => (
          <div 
            key={catIdx} 
            className={`skill-cat reveal ${catIdx > 0 ? `reveal-delay-${catIdx}` : ''}`}
          >
            <div className="skill-cat-title">{cat.title}</div>
            <div className="skill-pills">
              {cat.skills.map((skill, sIdx) => (
                <div key={sIdx} className="skill-pill">
                  <span>{skill.name}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                    <span style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: '0.75rem', color: 'var(--accent2)' }}>{skill.val}%</span>
                    <div className="skill-bar-wrap">
                      <div
                        className="skill-bar"
                        data-w={skill.val}
                        style={{ width: visible ? `${skill.val}%` : '0%' }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="skills-extra reveal reveal-delay-2">
        <span className="skills-extra-label">Also worked with</span>
        <div className="skills-extra-tags">
          {extraTools.map((tool, idx) => (
            <span key={idx} className="tag">{tool}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
