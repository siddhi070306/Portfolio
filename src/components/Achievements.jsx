import { useState, useEffect } from 'react';
import hackWaveImg from '../assets/HackWave3.jpg';
import buildForGoodImg from '../assets/Build_for_Good.jpg';

const featuredAchievements = [
  {
    num: '01',
    badge: '2nd Place · Runner Up',
    category: 'National Level Hackathon',
    title: 'HackWave 3.0',
    subtitle: 'CDGI, Indore · Team Apex Zenith',
    desc: 'Secured 2nd position at a 36-hour national-level hackathon organized by Chameli Devi Group of Institutions (CDGI), Indore. Built Apex Zenith — a financial event impact graph and multi-asset contagion engine featuring causal market validation, Monte Carlo simulations, and a citation-grounded RAG assistant.',
    stats: [
      { label: 'Prize', value: '₹25,000' },
      { label: 'Format', value: '36 Hours' },
      { label: 'Date', value: 'Oct 2025' }
    ],
    tags: ['Runner Up', 'Apex Zenith', 'Fintech'],
    image: hackWaveImg,
    imagePosition: 'center 22%',
    link: 'https://github.com/siddhi070306/Apex-Zenith-Fintech',
    linkLabel: 'View Project ↗'
  },
  {
    num: '02',
    badge: 'Top 10 Finalist',
    category: 'Social Impact Hackathon',
    title: 'Build for Good',
    subtitle: 'Sama Digital Foundation · Karnataka',
    desc: 'Selected among the Top 10 teams at the Build for Good hackathon hosted by Sama Digital Foundation in Karnataka. Built AshaMitra — an AI-driven multilingual healthcare support platform empowering ASHA workers with symptom assessment, patient risk classification, and referral guidance.',
    stats: [
      { label: 'Standing', value: 'Top 10' },
      { label: 'Location', value: 'Karnataka' },
      { label: 'Project', value: 'AshaMitra' }
    ],
    tags: ['Top 10', 'Healthcare AI', 'Social Impact'],
    image: buildForGoodImg,
    imagePosition: 'center 22%',
    link: 'https://asha-mitra.vercel.app/',
    linkLabel: 'View Project ↗'
  }
];

const timelineMilestones = [
  {
    year: '2025',
    category: 'Hackathon',
    title: 'Hack with Mumbai — Finalist',
    org: 'Regional Hackathon · Top 15 Teams',
    desc: 'Placed in the Top 15 teams at a competitive regional hackathon, building and pitching a working product under tight deadlines.'
  },
  {
    year: '2025 — Now',
    category: 'Leadership',
    title: 'Web Development Lead',
    org: 'GDGC — NMIET, Pune',
    desc: 'Leading student MERN teams for community apps and event sites while mentoring 20+ students through workshops and code reviews.'
  },
  {
    year: 'Ongoing',
    category: 'Open Source',
    title: 'Open-Source Contributor',
    org: 'GitHub · Collaborative Engineering',
    desc: 'Bug fixes, code improvements, documentation updates, and collaborative Git workflows across open-source repositories.'
  }
];

const Achievements = () => {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selected]);

  return (
    <section id="achievements">
      <div className="section-num reveal">03 — Achievements</div>
      <h2 className="section-title reveal reveal-delay-1">
        Milestones &amp; <em>recognition</em>
      </h2>

      {/* Featured Magazine Spreads */}
      <div className="ach-spotlights">
        {featuredAchievements.map((item, idx) => {
          const isReversed = idx % 2 === 1;
          return (
            <article
              key={item.num}
              className={`ach-spotlight reveal${idx > 0 ? ' reveal-delay-2' : ''}${isReversed ? ' is-reversed' : ''}`}
            >
              {/* Photo Frame with Offset Gold Backing */}
              <div
                className="ach-spotlight-media-wrap"
                onClick={() => setSelected(item)}
                role="button"
                tabIndex={0}
                aria-label={`Preview photo for ${item.title}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelected(item);
                  }
                }}
              >
                <div className="ach-frame-offset" aria-hidden="true"></div>
                <div className="ach-spotlight-media">
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.badge}`}
                    loading="lazy"
                    style={{ objectPosition: item.imagePosition }}
                  />
                  <div className="ach-media-scrim" aria-hidden="true"></div>
                  <span className="ach-badge">{item.badge}</span>
                  <span className="ach-zoom-pill">Expand ↗</span>
                </div>
              </div>

              {/* Editorial Story Column */}
              <div className="ach-spotlight-body">
                <span className="ach-ghost-num" aria-hidden="true">{item.num}</span>

                <div className="ach-eyebrow">{item.category}</div>
                <h3 className="ach-headline">{item.title}</h3>
                <div className="ach-subtitle">// {item.subtitle}</div>
                <p className="ach-desc">{item.desc}</p>

                <div className="ach-stats-row">
                  {item.stats.map((stat, sIdx) => (
                    <div key={sIdx} className="ach-stat">
                      <span className="ach-stat-value">{stat.value}</span>
                      <span className="ach-stat-label">{stat.label}</span>
                    </div>
                  ))}
                </div>

                <div className="ach-actions">
                  <div className="ach-tags">
                    {item.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="tag">{tag}</span>
                    ))}
                  </div>
                  <div className="ach-links">
                    <button
                      type="button"
                      className="ach-action-btn"
                      onClick={() => setSelected(item)}
                    >
                      View Photo
                    </button>
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link-btn"
                      >
                        {item.linkLabel || 'Project ↗'}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Editorial Timeline Ledger */}
      <div className="ach-ledger reveal">
        <div className="ach-ledger-header">
          <span className="ach-ledger-label">Also Notable</span>
          <span className="ach-ledger-rule" aria-hidden="true"></span>
        </div>

        <div className="ach-timeline">
          {timelineMilestones.map((item, idx) => (
            <div key={idx} className="ach-tl-item">
              <div className="ach-tl-year">{item.year}</div>
              <div className="ach-tl-rail" aria-hidden="true">
                <span className="ach-tl-dot"></span>
              </div>
              <div className="ach-tl-content">
                <div className="ach-tl-top">
                  <h4 className="ach-tl-title">{item.title}</h4>
                  <span className="ach-tl-cat">{item.category}</span>
                </div>
                <div className="ach-tl-org">// {item.org}</div>
                <p className="ach-tl-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div
          className="achievement-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div
            className="achievement-lightbox-inner"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="achievement-lightbox-close"
              aria-label="Close preview"
              onClick={() => setSelected(null)}
            >
              ×
            </button>
            <div className="achievement-lightbox-media">
              <img src={selected.image} alt={selected.title} />
            </div>
            <div className="achievement-lightbox-caption">
              <div className="achievement-meta">
                <span className="achievement-cat">{selected.badge}</span>
                <span className="achievement-year">{selected.category}</span>
              </div>
              <h4>{selected.title}</h4>
              <p>{selected.desc}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Achievements;
