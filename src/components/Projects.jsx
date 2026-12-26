import React from 'react';
import ashaMitraImg from '../assets/image.png';
import nexusImg from '../assets/image copy.png';
import agriImg from '../assets/image copy 2.png';
import apexZenithImg from '../assets/apex-zenith.png';

const Projects = () => {
  const projectsList = [
    {
      num: '01',
      title: 'AshaMitra',
      role: 'Lead Developer',
      desc: 'AshaMitra is an AI-driven healthcare support platform for ASHA workers, offering symptom assessment, patient risk classification, and referral recommendations in multiple Indian languages to improve rural healthcare access.',
      tags: ['AI', 'Healthcare', 'React', 'Multilingual'],
      live: 'https://asha-mitra.vercel.app/',
      github: 'https://github.com/siddhi070306/ASHA-MITRA',
      image: ashaMitraImg
    },
    {
      num: '02',
      title: 'Nexus',
      role: 'Backend Developer',
      desc: 'Nexus is an online platform built to help communities prepare for, respond to, and recover from natural disasters. It connects local authorities, volunteers, and victims in real time so everyone can work together safely. The app features live crisis maps, resource tracking, a secure volunteer sign-up system, and a blockchain-secured portal for donations.',
      tags: ['Blockchain', 'Node.js', 'WebSockets', 'Maps API'],
      live: 'https://nexus-disaster-relief.vercel.app/',
      github: 'http://github.com/siddhi070306/Nexus',
      image: nexusImg
    },
    {
      num: '03',
      title: 'Agri Advisor',
      role: 'Backend, Lead',
      desc: 'Architected the MERN backend engine and implemented a real-time, low-latency expert consultation chat using Socket.io. Configured scalable server logic, secure credentials handling, and progressive web caching for seamless offline use in rural agricultural zones. Shout out to the team Vedika(socket.io), Anish(PWA), Shravani(Frontend)',
      tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'PWA'],
      live: 'https://agri-advisor-farm.vercel.app',
      github: 'https://github.com/siddhi070306/AgriAdvisor',
      image: agriImg
    },
    {
      num: '04',
      title: 'Apex Zenith',
      role: 'Full-Stack Developer',
      desc: 'Financial event impact graph and multi-asset contagion engine that transforms live news, SEC 8-K filings, and commodity shocks into a 4-tier causal dependency graph. Validates links against FRED and Yahoo Finance market data, runs Monte Carlo volatility simulations and historical analogs, finds portfolio hedges, and includes a citation-grounded RAG assistant.',
      tags: ['Python', 'FastAPI', 'React', 'Vite', 'Knowledge Graph', 'RAG'],
      live: 'https://siddhi-bhosale.vercel.app/',
      github: 'https://github.com/siddhi070306/Apex-Zenith-Fintech',
      image: apexZenithImg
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
              
              {project.image && (
                <div className="project-img" style={{ display: 'block' }}>
                  <img src={project.image} alt={project.title} />
                </div>
              )}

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
