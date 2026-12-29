import React from "react";
import { motion } from "framer-motion";
import { Calendar, GraduationCap } from "lucide-react";
import { EDUCATION } from "../data/portfolioData";

export default function Education() {
  return (
    <motion.div
      className="page-container"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <header className="page-header">
        <span className="page-eyebrow">Academic Background</span>
        <h1 className="page-title">Education</h1>
        <p className="page-subtitle">
          Undergraduate degree program, academic standing, and campus involvement.
        </p>
      </header>

      <div className="timeline">
        {EDUCATION.map((edu) => (
          <article key={edu.institution} className="timeline-item surface-card">
            <span className="timeline-dot" aria-hidden="true" />
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10, marginBottom: 10 }}>
              <div>
                <h2 className="card-title" style={{ fontSize: "1.4rem", marginBottom: 4 }}>
                  {edu.degree}
                </h2>
                <div style={{ color: "var(--accent)", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <GraduationCap size={17} /> {edu.institution}
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                <span className="status-badge">
                  <Calendar size={12} /> {edu.period}
                </span>
                <span className="status-badge sky">CGPA: {edu.cgpa}</span>
              </div>
            </div>

            <p style={{ margin: "0 0 16px 0", color: "var(--text-secondary)" }}>
              {edu.graduation}
            </p>

            <h3 style={{ margin: "0 0 8px 0", fontSize: "0.96rem", color: "var(--text)" }}>
              Student Activities &amp; Leadership
            </h3>
            <ul style={{ margin: 0, paddingLeft: 20, color: "var(--text-secondary)" }}>
              {edu.activities.map((a) => (
                <li key={a} style={{ marginBottom: 4 }}>{a}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </motion.div>
  );
}
