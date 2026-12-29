import React from "react";
import { motion } from "framer-motion";
import { Download, ExternalLink, Linkedin } from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
} from "../data/portfolioData";

export default function Resume() {
  const edu = EDUCATION[0];
  return (
    <motion.div
      className="page-container"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <header className="page-header">
        <span className="page-eyebrow">Curriculum Vitae</span>
        <h1 className="page-title">Resume</h1>
        <p className="page-subtitle">
          Public resume preview and downloadable PDF. To get in touch directly, please connect on LinkedIn.
        </p>
        <div className="hero-actions" style={{ marginTop: 20 }}>
          <a
            href="./resume.pdf"
            download="Keerthana_R_Resume.pdf"
            className="btn btn-primary"
          >
            <Download size={16} /> Download PDF
          </a>
          <a
            href="./resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <ExternalLink size={16} /> Open in New Tab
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
      </header>

      <div className="grid-3" style={{ marginBottom: 24 }}>
        <section className="surface-card">
          <h2 style={{ margin: "0 0 8px 0", fontSize: "1rem", color: "var(--accent)" }}>Education</h2>
          <strong style={{ color: "var(--text)" }}>{edu.degree}</strong>
          <div style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginTop: 4 }}>
            {edu.institution} • CGPA {edu.cgpa}
          </div>
          <div style={{ color: "var(--muted)", fontSize: "0.86rem", marginTop: 2 }}>
            {edu.graduation}
          </div>
        </section>

        <section className="surface-card">
          <h2 style={{ margin: "0 0 8px 0", fontSize: "1rem", color: "var(--accent)" }}>Completed Internships</h2>
          {EXPERIENCES.map((e) => (
            <div key={e.id} style={{ fontSize: "0.9rem", marginBottom: 6 }}>
              <strong style={{ color: "var(--text)" }}>{e.company}</strong>
              <span style={{ color: "var(--muted)" }}> — {e.role}</span>
            </div>
          ))}
        </section>

        <section className="surface-card">
          <h2 style={{ margin: "0 0 8px 0", fontSize: "1rem", color: "var(--accent)" }}>Certifications</h2>
          {CERTIFICATIONS.map((c) => (
            <div key={c.id} style={{ fontSize: "0.9rem", marginBottom: 6 }}>
              <strong style={{ color: "var(--text)" }}>{c.title}</strong>
              <span style={{ color: "var(--muted)" }}> ({c.issued})</span>
            </div>
          ))}
        </section>
      </div>

      <iframe
        src="./resume.pdf"
        title="Keerthana R Resume"
        className="pdf-frame"
      />
      <p style={{ color: "var(--muted)", fontSize: "0.84rem", textAlign: "center", marginTop: 10 }}>
        On mobile browsers that do not render inline PDFs, use “Open in New Tab” or “Download PDF” above.
      </p>
    </motion.div>
  );
}
