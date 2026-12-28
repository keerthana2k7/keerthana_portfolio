import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Award,
  Briefcase,
  Code2,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Mail,
  ShieldCheck,
  Trophy,
  Users,
} from "lucide-react";
import {
  ACHIEVEMENTS,
  ADDITIONAL_PROJECTS,
  CERTIFICATIONS,
  COMMUNITY_AND_LEADERSHIP,
  EDUCATION,
  FEATURED_PROJECTS,
  INTERNSHIPS,
  PROFILE,
  SKILL_CATEGORIES,
} from "../data/portfolioData";
import "../CSS/Home.css";
import "../index.css";

import photo from "../../public/photo.jpg";
import githubLogo from "../../public/github.png";
import linkedinLogo from "../../public/linkedin.png";
import gmailLogo from "../../public/gmail.png";

const sectionStyle = {
  width: "100%",
  maxWidth: "1200px",
  background: "rgba(255,255,255,0.03)",
  border: "1px solid rgba(255,255,255,0.07)",
  borderRadius: 16,
  padding: "28px 30px",
};

const headingStyle = {
  fontSize: "1.6rem",
  color: "#38bdf8",
  margin: "0 0 14px 0",
  display: "flex",
  alignItems: "center",
  gap: 10,
  fontWeight: 700,
};

export default function Home() {
  const tags = [
    "CSE Undergraduate",
    "AWS Certified (SAA-C03)",
    "Java & Spring Boot",
    "Full-Stack Developer",
    "SIH 2025 Pre-Finalist",
  ];

  const quickLinks = [
    { img: githubLogo, title: "GitHub", link: PROFILE.github },
    { img: linkedinLogo, title: "LinkedIn", link: PROFILE.linkedin },
    { img: gmailLogo, title: "Email", link: `mailto:${PROFILE.email}` },
  ];

  const textProfiles = [
    { label: "HackerRank", link: PROFILE.hackerrank },
    { label: "GeeksforGeeks", link: PROFILE.geeksforgeeks },
  ];

  return (
    <section className="home-section">
      {/* 1. Hero */}
      <div className="home-top">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="photo-container"
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="photo-ring"
          />
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="photo-frame"
          >
            <motion.img
              src={photo}
              alt="Keerthana R"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.9 }}
              className="profile-photo"
            />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="home-info"
        >
          <h1 className="home-title">
            Hi, I’m{" "}
            <motion.span
              animate={{ backgroundPositionX: ["0%", "200%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="home-name"
            >
              {PROFILE.name}
            </motion.span>
          </h1>

          <p
            style={{
              fontSize: "1.12rem",
              color: "rgba(255,255,255,0.92)",
              margin: "0.4rem 0 0.6rem 0",
              lineHeight: 1.5,
              fontWeight: 500,
            }}
          >
            {PROFILE.headline}
          </p>

          <p style={{ fontSize: "0.95rem", color: "#94a3b8", margin: 0 }}>
            {PROFILE.statusNote}
          </p>

          <motion.div className="profession-tags">
            {tags.map((role) => (
              <motion.div
                key={role}
                whileHover={{
                  scale: 1.05,
                  background: "linear-gradient(90deg,var(--accent),var(--accent-2))",
                }}
                transition={{ type: "spring", stiffness: 200 }}
                className="profession-tag"
              >
                {role}
              </motion.div>
            ))}
          </motion.div>

          <motion.div className="info-cards">
            {[
              { label: "Location", value: PROFILE.location },
              { label: "Education", value: "B.E. CSE • Kongu Engineering College" },
              { label: "Email", value: PROFILE.email },
            ].map((info) => (
              <motion.div
                key={info.label}
                whileHover={{ y: -4, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 250 }}
                className="info-card"
              >
                <strong>{info.label}</strong>
                <p>{info.value}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* 2. About Me */}
      <motion.div
        style={sectionStyle}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 style={headingStyle}>About Me</h2>
        <p style={{ color: "#cbd5e1", lineHeight: 1.75, margin: 0 }}>
          {PROFILE.summary}
        </p>
        <div style={{ marginTop: 14 }}>
          <Link to="/about" style={{ color: "#38bdf8", textDecoration: "none", fontWeight: 600 }}>
            View full profile →
          </Link>
        </div>
      </motion.div>

      {/* 3. Internship Experience (Completed) */}
      <motion.div
        style={sectionStyle}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 style={headingStyle}>
          <Briefcase size={22} /> Internship Experience
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
          {INTERNSHIPS.map((item) => (
            <div
              key={item.id}
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 12,
                padding: 18,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                <strong style={{ color: "#fff", fontSize: "1.05rem" }}>{item.role}</strong>
                <span
                  style={{
                    fontSize: "0.75rem",
                    padding: "2px 10px",
                    borderRadius: 999,
                    border: "1px solid rgba(148,163,184,0.35)",
                    color: "#cbd5e1",
                  }}
                >
                  {item.status}
                </span>
              </div>
              <div style={{ color: "#60a5fa", fontSize: "0.92rem", marginTop: 4 }}>
                {item.company} • {item.duration}
              </div>
              <ul style={{ color: "#cbd5e1", fontSize: "0.9rem", paddingLeft: 18, margin: "10px 0 0 0", lineHeight: 1.6 }}>
                {item.bullets.map((b, idx) => (
                  <li key={idx}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>

      {/* 4. Featured Projects */}
      <motion.div
        style={sectionStyle}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 style={headingStyle}>
          <Code2 size={22} /> Featured Projects
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 18 }}>
          {FEATURED_PROJECTS.map((p) => (
            <div
              key={p.id}
              style={{
                background: "rgba(255,255,255,0.02)",
                border: `1px solid ${p.accent}33`,
                borderRadius: 12,
                padding: 18,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                  <span style={{ fontSize: "0.75rem", color: p.accent, fontWeight: 600 }}>{p.category}</span>
                  <span style={{ fontSize: "0.75rem", color: "#cbd5e1" }}>{p.status}</span>
                </div>
                <h3 style={{ color: "#fff", fontSize: "1.1rem", margin: "8px 0 6px 0" }}>{p.title}</h3>
                <p style={{ color: "#cbd5e1", fontSize: "0.9rem", lineHeight: 1.6, margin: 0 }}>{p.description}</p>
              </div>
              <div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
                  {p.tech.slice(0, 7).map((t) => (
                    <span
                      key={t}
                      style={{
                        fontSize: "0.74rem",
                        padding: "3px 8px",
                        borderRadius: 6,
                        background: "rgba(255,255,255,0.05)",
                        color: "#cbd5e1",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: 6, color: p.accent, textDecoration: "none", fontSize: "0.9rem", fontWeight: 600 }}
                >
                  <Github size={15} /> Repository
                </a>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 14 }}>
          <Link to="/projects" style={{ color: "#38bdf8", textDecoration: "none", fontWeight: 600 }}>
            Explore all projects &amp; details →
          </Link>
        </div>
      </motion.div>

      {/* 5. Additional Projects */}
      <motion.div
        style={sectionStyle}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 style={headingStyle}>Additional Projects</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
          {ADDITIONAL_PROJECTS.map((p) => (
            <div
              key={p.id}
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 12,
                padding: 16,
              }}
            >
              <strong style={{ color: "#e2e8f0", fontSize: "0.98rem" }}>{p.title}</strong>
              <div style={{ color: "#94a3b8", fontSize: "0.78rem", margin: "4px 0 8px 0" }}>
                {p.ownership} • {p.status}
              </div>
              <p style={{ color: "#cbd5e1", fontSize: "0.86rem", lineHeight: 1.5, margin: "0 0 10px 0" }}>
                {p.description}
              </p>
              <a
                href={p.repo}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: 5, color: "#38bdf8", textDecoration: "none", fontSize: "0.85rem", fontWeight: 600 }}
              >
                <ExternalLink size={13} /> GitHub
              </a>
            </div>
          ))}
        </div>
      </motion.div>

      {/* 6. Technical Skills */}
      <motion.div
        style={sectionStyle}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 style={headingStyle}>Technical Skills</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
          {SKILL_CATEGORIES.map((cat) => (
            <div
              key={cat.title}
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 12,
                padding: 14,
              }}
            >
              <h3 style={{ color: "#60a5fa", fontSize: "0.95rem", margin: "0 0 8px 0" }}>{cat.title}</h3>
              <p style={{ color: "#cbd5e1", fontSize: "0.88rem", lineHeight: 1.55, margin: 0 }}>
                {cat.items.join(" • ")}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* 7. Certifications */}
      <motion.div
        style={sectionStyle}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 style={headingStyle}>
          <ShieldCheck size={22} /> Certifications &amp; Professional Training
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
          {CERTIFICATIONS.map((c) => (
            <div
              key={c.id}
              style={{
                background: c.featured
                  ? "linear-gradient(135deg, rgba(245,158,11,0.12), rgba(15,23,42,0.9))"
                  : "rgba(255,255,255,0.02)",
                border: c.featured
                  ? "1px solid rgba(245,158,11,0.45)"
                  : "1px solid rgba(255,255,255,0.08)",
                borderRadius: 12,
                padding: 18,
              }}
            >
              <div style={{ fontSize: "0.75rem", fontWeight: 700, color: c.featured ? "#fbbf24" : "#94a3b8", textTransform: "uppercase" }}>
                {c.featured ? "Featured Certification" : c.type}
              </div>
              <h3 style={{ color: "#fff", margin: "6px 0 4px 0", fontSize: "1.1rem" }}>{c.title}</h3>
              <div style={{ color: "#cbd5e1", fontSize: "0.9rem" }}>
                {c.issuer}
                {c.examCode ? ` • Exam: ${c.examCode}` : ""} • Issued: {c.issued}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* 8. Achievements */}
      <motion.div
        style={sectionStyle}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 style={headingStyle}>
          <Trophy size={22} /> Achievements
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
          {[...ACHIEVEMENTS.awards, ...ACHIEVEMENTS.finalists, ...ACHIEVEMENTS.participation].map((a) => (
            <div
              key={a.title}
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 12,
                padding: 14,
              }}
            >
              <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "#fbbf24", textTransform: "uppercase" }}>
                {a.label}
              </span>
              <div style={{ color: "#fff", fontWeight: 600, fontSize: "0.95rem", marginTop: 4 }}>{a.title}</div>
              <div style={{ color: "#94a3b8", fontSize: "0.84rem", marginTop: 2 }}>{a.org}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* 9. Open Source & Leadership */}
      <motion.div
        style={sectionStyle}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 style={headingStyle}>
          <Users size={22} /> Open Source &amp; Leadership
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
          {COMMUNITY_AND_LEADERSHIP.map((item) => (
            <div
              key={item.title}
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 12,
                padding: 14,
              }}
            >
              <span style={{ fontSize: "0.74rem", color: "#38bdf8", fontWeight: 600 }}>{item.role}</span>
              <div style={{ color: "#fff", fontWeight: 600, fontSize: "0.95rem", marginTop: 4 }}>{item.title}</div>
              <div style={{ color: "#cbd5e1", fontSize: "0.86rem", marginTop: 4, lineHeight: 1.5 }}>{item.description}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* 10. Education */}
      <motion.div
        style={sectionStyle}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 style={headingStyle}>
          <GraduationCap size={22} /> Education
        </h2>
        {EDUCATION.map((edu) => (
          <div key={edu.institution} style={{ color: "#cbd5e1", lineHeight: 1.7 }}>
            <strong style={{ color: "#fff", fontSize: "1.08rem" }}>{edu.degree}</strong>
            <div>{edu.institution}</div>
            <div>
              CGPA: <strong style={{ color: "#38bdf8" }}>{edu.cgpa}</strong> • {edu.graduation}
            </div>
          </div>
        ))}
      </motion.div>

      {/* 11. Resume */}
      <motion.div
        style={{ ...sectionStyle, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div>
          <h2 style={{ ...headingStyle, marginBottom: 4 }}>
            <Award size={22} /> Resume
          </h2>
          <p style={{ color: "#cbd5e1", margin: 0, fontSize: "0.92rem" }}>
            View the latest resume online or download the PDF copy.
          </p>
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link
            to="/resume"
            style={{
              padding: "10px 18px",
              borderRadius: 10,
              border: "1px solid rgba(56,189,248,0.4)",
              color: "#38bdf8",
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            Open Resume Viewer
          </Link>
          <a
            href="./resume.pdf"
            download="Keerthana_R_Resume.pdf"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "10px 18px",
              borderRadius: 10,
              background: "linear-gradient(90deg, #0284c7, #0369a1)",
              color: "#fff",
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            <Download size={16} /> Download PDF
          </a>
        </div>
      </motion.div>

      {/* 12. Contact */}
      <motion.div className="quick-links" style={{ marginTop: "1rem", marginBottom: "2rem" }}>
        <h2 className="quick-links-title">Connect with me</h2>
        <div className="quick-links-list">
          {quickLinks.map((item) => (
            <motion.a
              key={item.title}
              href={item.link}
              title={item.title}
              aria-label={item.title}
              target={item.link.startsWith("mailto:") ? undefined : "_blank"}
              rel={item.link.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              whileHover={{ scale: 1.15, rotate: 4 }}
              transition={{ type: "spring", stiffness: 250 }}
            >
              <motion.img
                src={item.img}
                alt={item.title}
                whileHover={{ filter: "drop-shadow(0 0 15px var(--accent)) brightness(1.2)" }}
                className="quick-link-img"
              />
            </motion.a>
          ))}
        </div>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center", marginTop: 8 }}>
          {textProfiles.map((p) => (
            <a
              key={p.label}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#94a3b8", textDecoration: "none", fontSize: "0.9rem", fontWeight: 600 }}
            >
              {p.label} ↗
            </a>
          ))}
          <Link to="/contact" style={{ display: "inline-flex", alignItems: "center", gap: 5, color: "#38bdf8", textDecoration: "none", fontSize: "0.9rem", fontWeight: 600 }}>
            <Mail size={14} /> Contact Form
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
