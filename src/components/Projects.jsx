import React from 'react';

const Projects = () => {
  const projectsList = [
    {
      num: '01',
      title: 'Agri Advisor',
      role: 'Backend, Lead',
      desc: 'Architected the MERN backend engine and implemented a real-time, low-latency expert consultation chat using Socket.io. Configured scalable server logic, secure credentials handling, and progressive web caching for seamless offline use in rural agricultural zones.Shout out to the team Vedika(socket.io),Anish(PWA),Shravani(Frontend)',
      tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'PWA'],
      live: 'https://agri-advisor-farm.vercel.app',
      github: 'https://github.com/siddhi070306/AgriAdvisor'
    },
    {
      num: '02',
      title: 'Newsetu',
      role: 'Core Developer, Lead',
      desc: 'Built the central parsing engine and intelligent bias-filtering logic for a multilingual AI news aggregator. Processed multi-source streams to combat regional misinformation and serve reliable neutral feeds.',
      tags: ['React', 'Node.js', 'Express', 'NewsAPI', 'NLP', 'Civic Tech'],
      live: '',
      github: 'https://github.com/shravaniwankhede/news-setu'
    },
    {
      num: '03',
      title: 'Mood Radio',
      role: 'Developer',
      desc: 'Integrated face-api.js directly in the browser to perform real-time facial expression mapping and emotion recognition. Automatically triggers personalized mood-based playlists loaded smoothly via ImageKit CDN.',
      tags: ['JavaScript', 'face-api.js', 'ImageKit', 'Web Audio', 'AI'],
      live: '',
      github: 'https://github.com/siddhi070306/mod-player'
    },
    {
      num: '04',
      title: 'Team Scylla Racing',
      role: 'Frontend & Animation Lead',
      desc: 'Designed and developed a highly interactive, animated website for NMIET\'s official motorsport ATV team. Leveraged Framer Motion and reactive transitions to produce immersive vehicle presentations, custom graphics, and fluid, high-octane UI experiences.',
      tags: ['React', 'Framer Motion', 'Vite', 'Lucide Icons', 'UI/UX'],
      live: 'https://team-scylla-website.vercel.app',
      github: 'https://github.com/siddhi070306/team_scylla_website'
    }
  ];

  return (
    <section id="projects">
      <div className="section-num reveal">02 — Selected Work</div>
      <h2 className="section-title reveal reveal-delay-1">Things I've <em>built</em></h2>
      
      <div className="projects-list">
        {projectsList.map((project, idx) => {
          const primaryLink = project.live || project.github;
          return (
            <div 
              key={idx} 
              className={`project-item reveal ${idx > 0 ? `reveal-delay-${idx}` : ''}`}
              onClick={() => window.open(primaryLink, '_blank', 'noopener,noreferrer')}
            >
              <div className="project-num">{project.num}</div>
              <div className="project-info">
                <div style={{ display: 'flex', alignItems: 'baseline', flexWrap: 'wrap' }}>
                  <h3>{project.title}</h3>
                  <span className="project-role">// {project.role}</span>
                </div>
                <p>{project.desc}</p>
                
                <div className="project-links">
                  {project.live && (
                    <a 
                      href={project.live} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="project-link-btn"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Live Demo ↗
                    </a>
                  )}
                  {project.github && (
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="project-link-btn"
                      onClick={(e) => e.stopPropagation()}
                    >
                      GitHub Code ↗
                    </a>
                  )}
                </div>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.8rem' }}>
                <div className="project-tags">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="tag">{tag}</span>
                  ))}
                </div>
                <div className="project-arrow">↗</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
