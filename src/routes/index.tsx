import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Manish Purohit — Video Editor" },
      {
        name: "description",
        content:
          "Independent video editor crafting music videos, brand films and social-first stories with rhythm, colour and intention.",
      },
      { property: "og:title", content: "Manish Purohit — Video Editor" },
      {
        property: "og:description",
        content: "Music videos, brand films and social-first stories by Manish Purohit.",
      },
    ],
  }),
  component: Portfolio,
});

type Edit = {
  title: string;
  kind: string;
  year: string;
  length: string;
  accent: string;
  note: string;
};

const edits: Edit[] = [
  { title: "Neon Nights", kind: "Music Video", year: "2026", length: "3:42", accent: "coral", note: "A little after hours" },
  { title: "Velocity", kind: "Sports Reel", year: "2026", length: "0:58", accent: "blue", note: "Find another gear" },
  { title: "Afterglow", kind: "Fashion Film", year: "2025", length: "1:30", accent: "pink", note: "Light, in motion" },
  { title: "Static Hearts", kind: "Short Film", year: "2025", length: "8:12", accent: "violet", note: "A story between scenes" },
  { title: "Drip Season", kind: "Brand Ad", year: "2025", length: "0:30", accent: "lime", note: "Made to make a mark" },
  { title: "Midnight Drive", kind: "Travel Edit", year: "2024", length: "2:05", accent: "amber", note: "Somewhere, slowly" },
];

const filters = ["All", ...new Set(edits.map((edit) => edit.kind))];

const experience = [
  {
    role: "Lead Video Editor",
    place: "Freelance",
    time: "2024 — Now",
    text: "Music videos, brand ads and reels for artists and creators. Colour grading, sound design and motion.",
  },
  {
    role: "Video Editor",
    place: "Creative Studio",
    time: "2023 — 2024",
    text: "Cut short-form content for social campaigns reaching millions of views.",
  },
  {
    role: "Junior Editor",
    place: "Production House",
    time: "2022 — 2023",
    text: "Assembly cuts, subtitles and colour correction for documentaries.",
  },
];

const skills = [
  "Premiere Pro",
  "After Effects",
  "DaVinci Resolve",
  "Final Cut Pro",
  "Colour Grading",
  "Sound Design",
  "Motion Graphics",
  "Storytelling",
];

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3.5 10h12m-5-5 5 5-5 5" />
      )}
    </svg>
  );
}

function EditCard({ edit, index }: { edit: Edit; index: number }) {
  return (
    <article className={`project-card accent-${edit.accent}`}>
      <div className={`project-art art-${edit.accent}`} aria-label={`${edit.kind} artwork`} role="img">
        <span className="art-index">0{index + 1} / 06</span>
        <span className="art-orbit orbit-one" />
        <span className="art-orbit orbit-two" />
        <span className="art-title">{edit.title}</span>
        <span className="art-note">{edit.note}</span>
        <span className="art-duration">{edit.length}</span>
        <span className="art-play" aria-hidden="true">
          <svg viewBox="0 0 20 20" fill="currentColor">
            <path d="M6.5 4.7c0-.7.8-1.1 1.4-.7l7.2 5.3c.5.3.5 1.1 0 1.4l-7.2 5.3c-.6.4-1.4 0-1.4-.7V4.7Z" />
          </svg>
        </span>
        <span className="art-grain" />
      </div>
      <div className="project-meta">
        <div>
          <p className="eyebrow">{edit.kind} <span>·</span> {edit.year}</p>
          <h3>{edit.title}</h3>
        </div>
        <span className="project-number">0{index + 1}</span>
      </div>
    </article>
  );
}

function Portfolio() {
  const [filter, setFilter] = useState("All");
  const visibleEdits = filter === "All" ? edits : edits.filter((edit) => edit.kind === filter);

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <header className="site-header">
        <nav className="nav-wrap" aria-label="Main navigation">
          <a className="wordmark" href="#top" aria-label="Manish Purohit home">
            MP<span>.</span>
          </a>
          <div className="nav-links">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
          <a className="availability" href="mailto:hello@manishpurohit.com">
            <span className="availability-dot" />
            Available for projects
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <p className="eyebrow hero-label"><span className="eyebrow-line" /> Independent video editor <span className="hero-location">Based in India · Working everywhere</span></p>
            <h1>
              I make pictures
              <br />
              <span>feel like something.</span>
            </h1>
            <div className="hero-bottom">
              <p className="hero-intro">
                I’m Manish — an editor shaping music, movement and raw moments into films that stay with you.
              </p>
              <a className="text-link" href="#work">
                Explore selected work <ArrowIcon />
              </a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-frame">
              <div className="hero-frame-inner">
                <span className="frame-stamp">CUT TO FEEL</span>
                <span className="hero-sun" />
                <span className="hero-horizon" />
                <span className="hero-silhouette" />
                <span className="frame-timecode">24 FPS&nbsp;&nbsp; 00:01:24:08</span>
              </div>
              <span className="frame-side">MP — EDITOR / STORYTELLER</span>
            </div>
            <span className="hero-caption">A frame is only the beginning.</span>
          </div>
          <a className="scroll-cue" href="#work"><span /> Scroll to explore</a>
        </section>

        <section id="work" className="work-section section-wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow section-kicker">A few things I’ve cut</p>
              <h2>Selected <span>work</span></h2>
            </div>
            <p className="section-aside">Different stories. One obsession:<br />getting the feeling just right.</p>
          </div>
          <div className="filter-row" aria-label="Filter projects">
            <span className="filter-label">Browse by</span>
            {filters.map((item) => (
              <button
                key={item}
                className={`filter-button${filter === item ? " is-active" : ""}`}
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="project-grid">
            {visibleEdits.map((edit) => (
              <EditCard key={edit.title} edit={edit} index={edits.indexOf(edit)} />
            ))}
          </div>
        </section>

        <section id="about" className="about-section section-wrap">
          <div className="about-intro">
            <p className="eyebrow section-kicker">A little about me</p>
            <h2>Good edits don’t just show you something. <span>They make you feel it.</span></h2>
            <p className="about-copy">
              I work across music, fashion, sport and film — bringing a considered eye, a curious ear and a deep love for the details to every frame.
            </p>
            <a className="text-link" href="mailto:hello@manishpurohit.com">
              Have a project in mind? <ArrowIcon />
            </a>
          </div>

          <div className="experience">
            <div className="experience-heading">
              <h3>Where I’ve been</h3>
              <span>2022 — NOW</span>
            </div>
            <ol className="timeline">
              {experience.map((item) => (
                <li key={item.role}>
                  <span className="timeline-dot" />
                  <div className="timeline-top">
                    <p className="timeline-time">{item.time}</p>
                    <h4>{item.role}</h4>
                    <p className="timeline-place">{item.place}</p>
                    <p className="timeline-text">{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="toolkit">
              <h3>In my toolkit</h3>
              <div className="skill-list">
                {skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section section-wrap">
          <div className="contact-topline"><span>Have something good in mind?</span><span>LET’S GET INTO IT <ArrowIcon diagonal /></span></div>
          <h2>Let’s make<br /><span>it matter.</span></h2>
          <div className="contact-bottom">
            <p>For projects, collaborations or a good conversation about a cut.</p>
            <div className="contact-links">
              <a className="contact-email" href="mailto:hello@manishpurohit.com">
                hello@manishpurohit.com <ArrowIcon diagonal />
              </a>
              <a className="contact-whatsapp" href="https://wa.me/919892938353" target="_blank" rel="noopener noreferrer">
                WhatsApp <ArrowIcon diagonal />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="wordmark" href="#top" aria-label="Back to top">MP<span>.</span></a>
        <p>Independent by choice. Collaborative by nature.</p>
        <span>© {new Date().getFullYear()} Manish Purohit</span>
      </footer>
    </div>
  );
}
