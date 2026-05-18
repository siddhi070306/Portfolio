import React from 'react';

const About = () => {
  return (
    <section id="about">
      <div className="section-num reveal">01 — About</div>
      <h2 className="section-title reveal reveal-delay-1">Crafting <em>digital</em><br />experiences</h2>
      
      <div className="about-grid">
        <div>
          <div className="about-text reveal reveal-delay-2">
            <p>I'm <strong>Siddhi Bhosale</strong>, a MERN Stack Developer and Designer from Pune, Maharashtra. I build full-stack web applications that are as thoughtful in their architecture as they are in their design.</p>
            <p>With experience as a <strong>Team Lead </strong>, I've shipped products at hackathons and pitch competitions — from civic tech platforms . I care about building things that solve <strong>real problems for real people</strong> also i include people in them so that they work with my phase and beacome like me.</p>
            <p>Currently pursuing engineering while actively exploring opportunities at the intersection of technology and social impact.</p>
          </div>
          
          <div className="about-stats reveal reveal-delay-3">
            <div className="stat-box">
              <div className="stat-num">10+</div>
              <div className="stat-label">Hackathons</div>
            </div>
            <div className="stat-box">
              <div className="stat-num">3+</div>
              <div className="stat-label">Projects Built</div>
            </div>
            <div className="stat-box">
              <div className="stat-num">MERN</div>
              <div className="stat-label">Stack of Choice</div>
            </div>
            <div className="stat-box">
              <div className="stat-num">∞</div>
              <div className="stat-label">Curiosity</div>
            </div>
          </div>
        </div>

        <div className="about-right-block reveal reveal-delay-2">
          <div className="info-item">
            <div className="info-label">Based in</div>
            <div className="info-val">Pune, Maharashtra, India</div>
          </div>
          <div className="info-item">
            <div className="info-label">Education</div>
            <div className="info-val">Engineering Student at NMIET</div>
          </div>
          <div className="info-item">
            <div className="info-label">Role</div>
            <div className="info-val">MERN-Stack Developer · Team Lead · Backend Architect</div>
          </div>
          <div className="info-item">
            <div className="info-label">Languages</div>
            <div className="info-val">Marathi · English · Hindi</div>
          </div>
          <div className="info-item">
            <div className="info-label">Interests</div>
            <div className="info-val">Civic Tech · Social Impact · UI/UX Design · Problem Solving ·    </div>
          </div>
          <div className="info-item">
            <div className="info-label">Open to</div>
            <div className="info-val">Internships · Hackathons · Freelance Projects</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
