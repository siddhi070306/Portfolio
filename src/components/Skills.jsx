import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React.js', val: 90 },
        { name: 'HTML / CSS', val: 95 },
        { name: 'JavaScript', val: 88 },
        { name: 'Tailwind CSS', val: 80 },
        { name: 'Leaflet.js', val: 70 }
      ]
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', val: 88 },
        { name: 'Express.js', val: 85 },
        { name: 'MongoDB', val: 82 },
        { name: 'Socket.IO', val: 72 },
        { name: 'REST APIs', val: 90 }
      ]
    },
    {
      title: 'Tools & Other',
      skills: [
        { name: 'Git / GitHub', val: 90 },
        { name: 'Figma', val: 75 },
        { name: 'Framer Motion', val: 80 },
        { name: 'PWA', val: 70 },
        { name: 'Google Auth', val: 80 }
      ]
    }
  ];

  return (
    <section id="skills">
      <div className="section-num reveal">03 — Skills</div>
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
                  {skill.name}
                  <div className="skill-bar-wrap">
                    {/* The skill observer in App.jsx will trigger these to slide out */}
                    <div className="skill-bar" data-w={skill.val}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
