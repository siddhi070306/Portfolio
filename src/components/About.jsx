import React from 'react';

const About = () => {
  return (
    <section id="about">
      <div className="section-num reveal">01 — About</div>
      <h2 className="section-title reveal reveal-delay-1">Crafting <em>digital</em><br />experiences</h2>
      
      <div className="about-grid">
        <div>
          <div className="about-text reveal reveal-delay-2">
            <p>I'm <strong>Siddhi Bhosale</strong>, a <strong>Full-Stack Developer</strong> from Pune, Maharashtra. I design and build end-to-end web applications — from responsive React interfaces to scalable Node.js, Express, and Python/FastAPI backends, databases, and real-time systems.</p>
            <p>With experience as a <strong>Team Lead</strong>, I've shipped products at hackathons and pitch competitions — including civic tech, healthcare AI, disaster relief, and fintech platforms. I care about building things that solve <strong>real problems for real people</strong>, bringing teammates along so everyone grows together.</p>
            <p>Currently pursuing B.E. in Computer Science at NMIET while actively exploring full-stack engineering roles at the intersection of technology, AI, and social impact.</p>
          </div>
          
          <div className="about-stats reveal reveal-delay-3">
            <div className="stat-box">
              <div className="stat-num">10+</div>
              <div className="stat-label">Hackathons</div>
            </div>
            <div className="stat-box">
              <div className="stat-num">4+</div>
              <div className="stat-label">Full-Stack Projects</div>
            </div>
            <div className="stat-box">
              <div className="stat-num stat-num-text">Full-Stack</div>
              <div className="stat-label">Core Focus</div>
            </div>
            <div className="stat-box">
              <div className="stat-num stat-num-inf">∞</div>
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
            <div className="info-val">B.E. Computer Science, NMIET (2028)</div>
          </div>
          <div className="info-item">
            <div className="info-label">Role</div>
            <div className="info-val">Full-Stack Developer · Team Lead · GDGC Web Dev Lead</div>
          </div>
          <div className="info-item">
            <div className="info-label">Languages</div>
            <div className="info-val">Marathi · English · Hindi</div>
          </div>
          <div className="info-item">
            <div className="info-label">Interests</div>
            <div className="info-val">Full-Stack Architecture · AI Systems · Civic Tech · Web3 · UI/UX</div>
          </div>
          <div className="info-item">
            <div className="info-label">Open to</div>
            <div className="info-val">Full-Stack Internships · SDE Roles · Hackathons · Freelance</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
