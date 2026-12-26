import React, { useEffect } from 'react';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    // Viewport IntersectionObserver to handle scroll entrances
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -60px 0px'
    });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // IntersectionObserver to animate skill bar percentages
    const skillObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.skill-bar').forEach((bar) => {
            setTimeout(() => {
              bar.style.width = bar.getAttribute('data-w') + '%';
            }, 200);
          });
        }
      });
    }, {
      threshold: 0.3
    });

    document.querySelectorAll('.skill-cat').forEach(el => skillObserver.observe(el));

    // Clean up observers on unmount
    return () => {
      revealObserver.disconnect();
      skillObserver.disconnect();
    };
  }, []);

  return (
    <>
      <Cursor />
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Achievements />
      <Skills />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
