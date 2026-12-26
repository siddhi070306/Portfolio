import React, { useState, useEffect } from 'react';

const Contact = () => {
  // Dynamic India Standard Time (IST) Clock
  const [time, setTime] = useState('');
  useEffect(() => {
    const updateTime = () => {
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      const formatter = new Intl.DateTimeFormat('en-US', options);
      setTime(formatter.format(new Date()));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Form Interactive States
  const [selectedTags, setSelectedTags] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // FAQ Accordion State
  const [activeFaq, setActiveFaq] = useState(null);

  const toggleTag = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleFaqToggle = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email) return;

    setIsSubmitting(true);

    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY || '2bf75b9b-12b3-4a2f-bb4e-54a09da875a6';

    const payload = {
      access_key: accessKey,
      name: name,
      email: email,
      message: message || "No message provided.",
      project_types: selectedTags.length > 0 ? selectedTags.join(', ') : 'Not Specified',
      subject: `New Portfolio Inquiry from ${name}`
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (data.success) {
        setIsSubmitted(true);
      } else {
        alert("Submission failed: " + data.message);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Something went wrong while sending your message. Please check your internet connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSelectedTags([]);
    setIsSubmitted(false);
  };

  const faqs = [
    {
      question: "What is your typical project workflow?",
      answer: "We start with a thorough discovery session to map requirements, data models, and architecture, followed by Figma concepts. Then I build the backend APIs, database layer, and responsive React frontend with testing and deployment."
    },
    {
      question: "Do you work with international clients?",
      answer: "Absolutely. I cooperate asynchronously with teams and founders globally. Using Slack, Notion, Loom, and GitHub, I maintain high transparency, rapid feedback loops, and overlapping communication hours."
    },
    {
      question: "Are you open to full-time roles?",
      answer: "Yes, I am open to discussing Full-Stack Developer / SDE internships, full-time remote positions, or long-term contract roles where I can contribute across frontend, backend, AI, and scalable system design."
    }
  ];

  const projectTags = [
    "Full-Stack Web Apps",
    "Backend & API Engineering",
    "AI & Real-Time Systems",
    "UI/UX & Frontend Design",
  ];



  return (
    <section id="contact">
      <div className="section-num reveal">05 — Collaboration Hub</div>
      <div className="section-title reveal">
        Let's create something <em>exceptional</em>.
      </div>

      <div className="contact-inner">
        {/* Left Column: Collaboration Metadata */}
        <div className="contact-left-new reveal">
          
          {/* Availability Status Badge */}
          <div className="availability-card">
            <div className="status-indicator">
              <span className="pulse-dot"></span>
              <span className="status-text">Available for Q3 / Q4 2026 projects</span>
            </div>
            <p className="availability-sub">Currently accepting select freelance inquiries, full-stack collaborations, and engineering internships.</p>
          </div>

          {/* Time and Location Glass Card */}
          <div className="hub-glass-card timezone-card">
            <div className="card-header-icon">🌐</div>
            <div className="timezone-details">
              <div className="tz-label">Local Time / Maharashtra, India</div>
              <div className="tz-time">{time || '12:00:00'} <span className="tz-zone">IST</span></div>
              <div className="tz-sub">Active globally via asynchronous collaboration workflows.</div>
            </div>
          </div>

          {/* Premium Resume Card */}
          <div className="hub-glass-card resume-glass-card">
            <div className="resume-meta-info">
              <div className="resume-card-title">Download Resume</div>
              <div className="resume-card-desc">PDF • Updated</div>
            </div>
            <a 
              href="/Resume.pdf" 
              download="Siddhi_Bhosale_Resume.pdf" 
              className="hub-download-btn"
            >
              <span className="dl-icon">↓</span>
              <span className="dl-text">Download CV</span>
            </a>
          </div>

          {/* FAQ Accordion */}
          <div className="faq-section">
            <h4 className="faq-section-title">Common Questions</h4>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div 
                  key={index} 
                  className={`faq-item ${activeFaq === index ? 'active' : ''}`}
                  onClick={() => handleFaqToggle(index)}
                >
                  <div className="faq-question">
                    <span>{faq.question}</span>
                    <span className="faq-icon">{activeFaq === index ? '−' : '+'}</span>
                  </div>
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Premium Form Workspace */}
        <div className="contact-right-new reveal reveal-delay-2">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="planner-form">
              <div className="form-intro">
                <h5>Start a Project</h5>
                <p>Select your criteria below to initialize our collaboration planner.</p>
              </div>

              {/* Tag Selector */}
              <div className="planner-group">
                <label className="planner-label">What can I help you build?</label>
                <div className="planner-tags">
                  {projectTags.map((tag) => {
                    const isSelected = selectedTags.includes(tag);
                    return (
                      <button
                        type="button"
                        key={tag}
                        className={`planner-tag ${isSelected ? 'selected' : ''}`}
                        onClick={() => toggleTag(tag)}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>



              {/* Text Fields */}
              <div className="form-fields-grid">
                <div className="float-group">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="float-input"
                  />
                </div>
                <div className="float-group">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    className="float-input"
                  />
                </div>
              </div>

              <div className="float-group full-width">
                <textarea
                  rows="4"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me a bit about your goals, timelines, or scope..."
                  className="float-input"
                ></textarea>
              </div>

              <div className="planner-submit-wrap">
                <button type="submit" className="btn-planner-submit" disabled={isSubmitting}>
                  <span>{isSubmitting ? 'Sending Request...' : 'Initialize Alignment →'}</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="form-success-card">
              <div className="success-icon-wrap">
                <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                  <circle className="checkmark-circle" cx="26" cy="26" r="25" fill="none" />
                  <path className="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
                </svg>
              </div>
              <h4 className="success-title">Connection Established!</h4>
              <p className="success-desc">
                Thank you for reaching out, <strong>{name}</strong>. I've received your request to collaborate on{" "}
                {selectedTags.length > 0 ? selectedTags.map(t => `'${t}'`).join(', ') : "your project"}. I'll review your scope and follow up via{" "}
                <strong>{email}</strong> within 24 hours.
              </p>
              <button type="button" className="btn-success-reset" onClick={resetForm}>
                Send another message
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
