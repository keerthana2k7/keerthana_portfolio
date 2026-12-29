import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";
import { EXPERIENCES } from "../data/portfolioData";

export default function Experience() {
  return (
    <motion.div
      className="page-container"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <header className="page-header">
        <span className="page-eyebrow">Internships</span>
        <h1 className="page-title">Experience</h1>
        <p className="page-subtitle">
          Chronological timeline of my completed software engineering and AI prompt engineering internships.
        </p>
      </header>

      <div className="timeline">
        {EXPERIENCES.map((exp) => (
          <article key={exp.id} className="timeline-item surface-card">
            <span className="timeline-dot" aria-hidden="true" />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                flexWrap: "wrap",
                gap: 10,
                marginBottom: 10,
              }}
            >
              <div>
                <h2 className="card-title" style={{ fontSize: "1.35rem", marginBottom: 4 }}>
                  {exp.role}
                </h2>
                <div
                  style={{
                    color: "var(--accent)",
                    fontWeight: 600,
                    fontSize: "1rem",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <Briefcase size={15} /> {exp.company}
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                <span className="status-badge">
                  <Calendar size={13} /> {exp.duration}
                </span>
                <span className="status-badge emerald">{exp.status}</span>
              </div>
            </div>

            <div className="tag-list" style={{ marginBottom: 16 }}>
              {exp.technologies.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>

            <div style={{ display: "grid", gap: 16 }}>
              <div>
                <h3 style={{ margin: "0 0 6px 0", fontSize: "0.95rem", color: "var(--text)" }}>
                  Responsibilities
                </h3>
                <ul style={{ margin: 0, paddingLeft: 20, color: "var(--text-secondary)" }}>
                  {exp.responsibilities.map((item, idx) => (
                    <li key={idx} style={{ marginBottom: 4 }}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 style={{ margin: "0 0 6px 0", fontSize: "0.95rem", color: "var(--text)" }}>
                  Contributions &amp; Outcomes
                </h3>
                <ul style={{ margin: 0, paddingLeft: 20, color: "var(--text-secondary)" }}>
                  {[...exp.contributions, ...exp.outcomes].map((item, idx) => (
                    <li key={idx} style={{ marginBottom: 4 }}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </motion.div>
  );
}
