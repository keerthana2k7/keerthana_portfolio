import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Briefcase,
  Code2,
  Download,
  GraduationCap,
  Linkedin,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  CERTIFICATIONS,
  HIGHLIGHTS,
  PROFILE,
} from "../data/portfolioData";
import photo from "../../public/photo.jpg";

const PREVIEW_CARDS = [
  {
    to: "/experience",
    icon: Briefcase,
    title: "Experience",
    desc: "Completed internships in Java backend engineering at Zoho Corporation and AI prompt engineering at Virdhi Tech Lab.",
  },
  {
    to: "/projects",
    icon: Code2,
    title: "Featured Projects",
    desc: "Deep dives into EduCloud (Spring Boot + React), RVKS Farm Management (Flask + PWA), and Smart Canteen System.",
  },
  {
    to: "/community",
    icon: Users,
    title: "Community",
    desc: "Open-source work with TNEBooks, TN JUG presentations at EPAM Systems, Bangalore JUG, and campus initiatives.",
  },
  {
    to: "/honors",
    icon: Award,
    title: "Honors & Achievements",
    desc: "Open Source Lab Best Contributor Award, Smart India Hackathon 2025 Pre-Finalist, and hackathon finalist finishes.",
  },
  {
    to: "/education",
    icon: GraduationCap,
    title: "Education",
    desc: "B.E. Computer Science and Engineering at Kongu Engineering College (2024–2028, CGPA 8.00/10).",
  },
  {
    to: "/certifications",
    icon: ShieldCheck,
    title: "Certifications",
    desc: "AWS Certified Solutions Architect – Associate (SAA-C03) and HCLTech AI LLM Python training certificate.",
  },
];

export default function Home() {
  const awsCert = CERTIFICATIONS.find((c) => c.featured);

  return (
    <div className="page-container">
      {/* Hero */}
      <motion.section
        className="hero-grid"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
      >
        <div>
          <span className="page-eyebrow">{PROFILE.statusLabel} • {PROFILE.institution}</span>
          <h1 className="hero-heading">Hi, I'm {PROFILE.name}</h1>
          <p className="hero-headline">{PROFILE.headline}</p>
          <p className="hero-intro">{PROFILE.intro}</p>
          <div className="hero-actions">
            <Link to="/projects" className="btn btn-primary">
              View Projects <ArrowRight size={16} />
            </Link>
            <a
              href="./resume.pdf"
              download="Keerthana_R_Resume.pdf"
              className="btn btn-secondary"
            >
              <Download size={16} /> Download Resume
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-linkedin"
            >
              <Linkedin size={16} /> Connect on LinkedIn
            </a>
          </div>
        </div>

        <div className="hero-portrait-wrap">
          <img
            src={photo}
            alt="Portrait of Keerthana R"
            className="hero-portrait"
            width="280"
            height="280"
          />
        </div>
      </motion.section>

      {/* Highlights */}
      <section aria-label="Professional Highlights" style={{ marginBottom: 34 }}>
        <div className="grid-4">
          {HIGHLIGHTS.map((h) => (
            <div key={h.label} className="surface-card" style={{ padding: "20px 22px" }}>
              <div className="stat-value">{h.value}</div>
              <div className="stat-label">{h.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* AWS Certification Spotlight */}
      {awsCert && (
        <section style={{ marginBottom: 40 }}>
          <div className="surface-card aws-spotlight">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 16,
              }}
            >
              <div style={{ maxWidth: 740 }}>
                <h2 style={{ margin: "0 0 8px 0", fontSize: "clamp(1.2rem, 2vw, 1.45rem)", color: "var(--text)" }}>
                  {awsCert.title} ({awsCert.examCode})
                </h2>
                <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.95rem" }}>
                  {awsCert.issuer} • Issued {awsCert.issued} — {awsCert.summary}
                </p>
              </div>
              <Link to="/certifications" className="btn btn-secondary">
                View Certifications <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Section Previews */}
      <section>
        <div className="section-heading">
          <h2 className="section-title">Explore My Work</h2>
        </div>
        <div className="grid-3">
          {PREVIEW_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.to}
                to={card.to}
                className="surface-card surface-card-interactive"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 14,
                  textDecoration: "none",
                }}
              >
                <div>
                  <Icon size={24} color="var(--accent)" style={{ marginBottom: 12 }} />
                  <h3 style={{ margin: "0 0 8px 0", color: "var(--text)", fontSize: "1.12rem" }}>
                    {card.title}
                  </h3>
                  <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.92rem", lineHeight: 1.6 }}>
                    {card.desc}
                  </p>
                </div>
                <span
                  style={{
                    color: "var(--accent)",
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                  }}
                >
                  Open {card.title} <ArrowRight size={14} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
