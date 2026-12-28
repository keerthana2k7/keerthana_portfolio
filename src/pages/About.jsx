import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import photo from "../../public/photo.jpg";

export default function About() {
  return (
    <motion.div
      className="page-container"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <header className="page-header">
        <span className="page-eyebrow">About</span>
        <h1 className="page-title">About Me</h1>
        <p className="page-subtitle">
          My academic background, engineering interests, completed internships, and community involvement.
        </p>
      </header>

      <div className="surface-card" style={{ display: "grid", gap: 22 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
          <img
            src={photo}
            alt="Portrait of Keerthana R"
            width="124"
            height="124"
            style={{
              width: 124,
              height: 124,
              borderRadius: 20,
              objectFit: "cover",
              border: "1px solid rgba(56, 189, 248, 0.35)",
              flexShrink: 0,
            }}
          />
          <div style={{ flex: 1, minWidth: 260 }}>
            <h2 style={{ margin: "0 0 6px 0", color: "#f8fafc", fontSize: "1.45rem" }}>
              {PROFILE.name}
            </h2>
            <p style={{ margin: "0 0 6px 0", color: "var(--accent)", fontWeight: 600 }}>
              {PROFILE.headline}
            </p>
            <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.94rem" }}>
              {PROFILE.degree} • {PROFILE.institution} ({PROFILE.academicPeriod}) • CGPA {PROFILE.cgpa}
            </p>
          </div>
        </div>

        <p style={{ margin: 0, color: "var(--text-secondary)", lineHeight: 1.8 }}>
          I am a Computer Science and Engineering undergraduate at Kongu Engineering College (expected graduation June 2028) focused on Java backend development, full-stack web engineering, and cloud architecture. I enjoy turning real operational requirements into structured, maintainable software grounded in object-oriented design, relational databases, and secure API practices.
        </p>

        <p style={{ margin: 0, color: "var(--text-secondary)", lineHeight: 1.8 }}>
          I have completed two internships: a six-month Java Backend Internship at Zoho Corporation (December 2025 – May 2026), where I reviewed and updated Java codebases and diagnosed production backend issues with the Technical Staff team, and an AI Prompt Engineering Internship at Virdhi Tech Lab Pvt. Ltd. (June 2026 – July 2026), where I refined prompts, evaluated AI outputs, collaborated on UI/UX workflows, and transferred knowledge to incoming interns. I am currently a full-time student with no active employment or internship role.
        </p>

        <p style={{ margin: 0, color: "var(--text-secondary)", lineHeight: 1.8 }}>
          In December 2026, I earned the AWS Certified Solutions Architect – Associate (SAA-C03) certification, strengthening my interest in designing secure, resilient, high-performing, and cost-optimized cloud systems. My flagship projects — EduCloud (Spring Boot, Spring Security, MySQL, Flyway, React), RVKS Farm Management System (Flask, SQLite, Docker, PWA), and Smart Canteen System (Java Swing, JDBC, MySQL) — reflect my focus on practical backend engineering and security-conscious design.
        </p>

        <p style={{ margin: 0, color: "var(--text-secondary)", lineHeight: 1.8 }}>
          Outside coursework, I stay involved with open-source and technical communities, including contributing to TNEBooks, presenting SQLBuilder as Team Lead at Java Meetup AI (EPAM Systems, Coimbatore), serving as SPOC for the Innovation &amp; Entrepreneurship Forum, and volunteering with NSS. I am seeking Java backend, software engineering, full-stack, and cloud computing internship opportunities where I can learn from experienced engineers and contribute to reliable systems.
        </p>

        <div className="hero-actions" style={{ paddingTop: 8, borderTop: "1px solid var(--border)" }}>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-linkedin"
          >
            <Linkedin size={16} /> Connect on LinkedIn
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <Github size={16} /> GitHub Profile
          </a>
          <Link to="/projects" className="btn btn-secondary">
            Explore Projects <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
