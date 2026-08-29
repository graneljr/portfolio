import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Code2,
  Mail,
  MapPin,
  Moon,
  Quote,
  SunMedium,
} from "lucide-react";
import me from "../assets/image.png";
import meNight from "../assets/night.png";
import event from "../assets/event.jpeg";
import groupfie from "../assets/groupfie.jpeg";
import networkingProject from "../assets/networking_project.jpg";
import presentation from "../assets/presentation.jpeg";
import presentation2 from "../assets/presentation2.jpg";
import tambay from "../assets/tambay.jpeg";
import { recent_projects } from "../utils/recentProjects";
import { techstack } from "../utils/techStack";
import { globalThemeStore } from "../zustand/globalThemeStore";

const MotionMain = motion.main;

const milestones = [
  {
    year: "Present",
    title: "Third-year BSIT student",
    description: "Major in System Development at PHINMA Araullo University.",
  },
  {
    year: "2026",
    title: "Project Manager & Full-stack Developer",
    description: "Led the development of a web and mobile resort booking system.",
  },
  {
    year: "2026",
    title: "Programming Quiz Bee Champion",
    description: "PHINMA Araullo University.",
  },
  {
    year: "2025",
    title: "Project Manager & Developer",
    description: "Built a web-based resort reservation system.",
  },
  {
    year: "2024",
    title: "Started learning programming",
    description: "Entered the BSIT program and started learning by building.",
  },
];

const photos = [
  [event, "University event"],
  [groupfie, "Armando with classmates"],
  [networkingProject, "Networking project presentation"],
  [presentation, "Armando presenting a project"],
  [presentation2, "Team project presentation"],
  [tambay, "Armando with classmates after class"],
];

const recommendations = [
  {
    name: "Jhon Patrick Zapanta",
    initials: "JZ",
    role: "Professor · BSIT Department",
    quote: "Armando consistently goes beyond what is required. His ability to grasp new concepts quickly and apply them in real projects is impressive for a third-year student.",
  },
  {
    name: "Juan dela Cruz",
    initials: "JD",
    role: "Senior Developer · Freelance",
    quote: "I had the pleasure of collaborating with Armando on a freelance project. He wrote clean, well-structured code and communicated clearly throughout the engagement.",
  },
  {
    name: "Lea Reyes",
    initials: "LR",
    role: "Classmate",
    quote: "Whenever our group got stuck, Armando was the first to help. He explains things patiently and makes sure everyone understands before moving on.",
  },
];

function SectionTitle({ children, action }) {
  return (
    <div className="compact-section-title">
      <h2>{children}</h2>
      {action}
    </div>
  );
}

function Home() {
  const dark = globalThemeStore((state) => state.isDarkMode);
  const toggleDarkMode = globalThemeStore((state) => state.toggleDarkMode);
  const navigate = useNavigate();
  const [selectedRecommendation, setSelectedRecommendation] = useState(0);

  return (
    <MotionMain
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="compact-portfolio"
    >
      <section className="profile-card">
        <div className="profile-photo">
          <img src={me} alt="Armando Granel Jr" className={dark ? "hidden-photo" : ""} />
          <img src={meNight} alt="" aria-hidden="true" className={dark ? "" : "hidden-photo"} />
        </div>

        <div className="profile-content">
          <div className="profile-heading">
            <div>
              <div className="name-row">
                <h1>Armando Granel Jr</h1>
                <span className="status-badge"><i /> Open to work</span>
              </div>
              <p className="profile-role">Full-stack Developer · BSIT Student</p>
            </div>
            <button
              type="button"
              className="icon-button"
              onClick={toggleDarkMode}
              aria-label={dark ? "Use light theme" : "Use dark theme"}
            >
              {dark ? <SunMedium size={17} /> : <Moon size={17} />}
            </button>
          </div>

          <p className="profile-summary">
            I build web applications with React, Node.js, and MongoDB. I enjoy
            solving practical problems, working with teams, and learning through projects.
          </p>

          <div className="profile-meta">
            <span><MapPin size={15} /> Rizal, Nueva Ecija, Philippines</span>
            <span><BookOpen size={15} /> PHINMA Araullo University</span>
          </div>

          <div className="profile-actions">
            <a className="compact-button primary" href="mailto:armandogranel2@gmail.com">
              <Mail size={16} /> Email me
            </a>
            <a
              className="compact-button"
              href="https://calendar.app.google/UE8SzGFFWpfAemMJ7"
              target="_blank"
              rel="noreferrer"
            >
              <CalendarDays size={16} /> Schedule a call
            </a>
          </div>
        </div>
      </section>

      <div className="compact-grid">
        <div className="compact-main-column">
          <section className="compact-panel">
            <SectionTitle>About</SectionTitle>
            <div className="about-text">
              <p>
                I’m an incoming third-year BSIT student and full-stack developer focused on
                building responsive, easy-to-use web applications.
              </p>
              <p>
                I have experience leading school projects, developing both frontend and
                backend features, and helping classmates understand programming concepts.
                I value clean code, clear communication, and steady improvement.
              </p>
            </div>
            <div className="simple-stats">
              <div><strong>7+</strong><span>Projects built</span></div>
              <div><strong>10+</strong><span>Classmates helped</span></div>
              <div><strong>2+</strong><span>Years learning</span></div>
            </div>
          </section>

          <section className="compact-panel">
            <SectionTitle
              action={<button className="small-link" onClick={() => navigate("/tech-stack")}>View all <ArrowRight size={14} /></button>}
            >
              Tech stack
            </SectionTitle>
            <div className="compact-stack">
              {techstack.slice(0, 3).map((stack) => (
                <div key={stack.label}>
                  <h3>{stack.label}</h3>
                  <div className="compact-tags">
                    {stack.items.slice(0, 6).map((item) => <span key={item}>{item}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="compact-panel" id="projects">
            <SectionTitle
              action={<button className="small-link" onClick={() => navigate("/projects")}>View all <ArrowRight size={14} /></button>}
            >
              Recent projects
            </SectionTitle>
            <div className="compact-projects">
              {recent_projects.slice(0, 4).map((project) => (
                <article key={project.title}>
                  <div className="project-title-row">
                    <Code2 size={16} />
                    <h3>{project.title}</h3>
                  </div>
                  <p>{project.desc}</p>
                  <div className="compact-tags">
                    {project.tools.slice(0, 5).map((tool) => <span key={tool}>{tool}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        <aside className="compact-side-column">
          <section className="compact-panel quick-info">
            <SectionTitle>Quick info</SectionTitle>
            <dl>
              <div><dt>Role</dt><dd>Full-stack Developer</dd></div>
              <div><dt>Education</dt><dd>BS Information Technology</dd></div>
              <div><dt>Availability</dt><dd className="available-text"><i /> Freelance · Part-time</dd></div>
              <div><dt>Languages</dt><dd>Filipino · English</dd></div>
              <div><dt>Email</dt><dd><a href="mailto:armandogranel2@gmail.com">armandogranel2@gmail.com</a></dd></div>
            </dl>
          </section>

          <section className="compact-panel">
            <SectionTitle>Milestones</SectionTitle>
            <div className="compact-timeline">
              {milestones.map((item, index) => (
                <div className="compact-timeline-item" key={`${item.year}-${item.title}`}>
                  <div className="compact-marker"><span className={index === 0 ? "current" : ""} /></div>
                  <div>
                    <time>{item.year}</time>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>

      <section className="compact-panel recommendations-panel">
        <SectionTitle
          action={<span className="recommendation-count">{recommendations.length} recommendations</span>}
        >
          Recommendations
        </SectionTitle>
        <div className="featured-recommendation">
          <Quote size={20} aria-hidden="true" />
          <blockquote>“{recommendations[selectedRecommendation].quote}”</blockquote>
          <div className="reviewer featured-reviewer">
            <span className="reviewer-avatar">{recommendations[selectedRecommendation].initials}</span>
            <div>
              <strong>{recommendations[selectedRecommendation].name}</strong>
              <small>{recommendations[selectedRecommendation].role}</small>
            </div>
          </div>
        </div>
        <div className="reviewer-list">
          {recommendations.map((recommendation, index) => (
            <button
              type="button"
              key={recommendation.name}
              className={index === selectedRecommendation ? "reviewer-option selected" : "reviewer-option"}
              onClick={() => setSelectedRecommendation(index)}
              aria-pressed={index === selectedRecommendation}
            >
              <span className="reviewer-avatar">{recommendation.initials}</span>
              <span>
                <strong>{recommendation.name}</strong>
                <small>{recommendation.role}</small>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="compact-panel photo-panel">
        <SectionTitle>Photos</SectionTitle>
        <div className="compact-photos">
          {photos.map(([src, alt]) => <img key={src} src={src} alt={alt} loading="lazy" />)}
        </div>
      </section>
    </MotionMain>
  );
}

export default Home;
