import React from "react";
import { motion } from "framer-motion";
import { Code2, ExternalLink, Github, Info } from "lucide-react";
import {
  ADDITIONAL_PROJECTS,
  FEATURED_PROJECTS,
} from "../data/portfolioData";

export default function Projects() {
  return (
    <motion.section
      className="container"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      id="projects"
    >
      <div
        className="card"
        style={{ background: "rgba(255,255,255,0.03)", borderRadius: 16, padding: "30px 26px" }}
      >
        <h2 style={{ fontSize: "2rem", color: "#38bdf8", margin: "0 0 8px 0", fontWeight: 700 }}>
          Featured Projects
        </h2>
        <p style={{ color: "#94a3b8", marginBottom: 26, lineHeight: 1.6 }}>
          A showcase of backend systems, full-stack web applications, and database-driven projects built with Java, Python, React, and SQL.
        </p>

        {/* Featured Project Cards */}
        <div
          className="projects-grid"
          style={{
            display: "grid",
            gap: 22,
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          }}
        >
          {FEATURED_PROJECTS.map((p, idx) => (
            <motion.article
              key={p.id}
              className="project-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              viewport={{ once: true }}
              style={{
                background: "linear-gradient(145deg, rgba(20,24,33,0.92), rgba(10,12,18,0.95))",
                border: `1px solid ${p.accent}33`,
                borderRadius: 16,
                padding: 20,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 14,
              }}
            >
              <div>
                {/* Clean visual header (no fake screenshots) */}
                <div
                  style={{
                    borderRadius: 12,
                    padding: "16px 18px",
                    background: `linear-gradient(135deg, ${p.accent}22, rgba(15,23,42,0.85))`,
                    border: `1px solid ${p.accent}33`,
                    marginBottom: 14,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <div>
                    <div style={{ fontSize: "0.75rem", fontWeight: 700, color: p.accent, textTransform: "uppercase" }}>
                      {p.category}
                    </div>
                    <div style={{ fontSize: "0.82rem", color: "#cbd5e1", marginTop: 4 }}>
                      {p.ownership} • {p.status}
                    </div>
                  </div>
                  <Code2 size={28} color={p.accent} />
                </div>

                <h3 style={{ fontSize: "1.22rem", color: "#fff", margin: "0 0 8px 0" }}>
                  {p.title}
                </h3>
                <p style={{ fontSize: "0.92rem", color: "#cbd5e1", margin: "0 0 12px 0", lineHeight: 1.6 }}>
                  {p.description}
                </p>

                <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "#94a3b8", marginBottom: 6, textTransform: "uppercase" }}>
                  Implemented Features
                </div>
                <ul style={{ margin: "0 0 12px 0", paddingLeft: 18, color: "#cbd5e1", fontSize: "0.86rem", lineHeight: 1.55 }}>
                  {p.features.map((f, i) => (
                    <li key={i} style={{ marginBottom: 4 }}>{f}</li>
                  ))}
                </ul>

                {p.planned && (
                  <div
                    style={{
                      background: "rgba(245,158,11,0.08)",
                      border: "1px solid rgba(245,158,11,0.3)",
                      borderRadius: 10,
                      padding: "10px 12px",
                      fontSize: "0.84rem",
                      color: "#fde68a",
                      marginBottom: 12,
                      display: "flex",
                      gap: 8,
                      alignItems: "flex-start",
                    }}
                  >
                    <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>
                      <strong>Planned / Pending:</strong> {p.planned}
                    </span>
                  </div>
                )}

                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      style={{
                        background: "rgba(56,189,248,0.08)",
                        border: "1px solid rgba(56,189,248,0.18)",
                        padding: "3px 8px",
                        borderRadius: 6,
                        fontSize: "0.76rem",
                        color: "#bae6fd",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  alignItems: "center",
                  borderTop: "1px solid rgba(255,255,255,0.07)",
                  paddingTop: 12,
                  gap: 10,
                  flexWrap: "wrap",
                }}
              >
                <div style={{ display: "flex", gap: 10 }}>
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      background: "linear-gradient(90deg, #0284c7, #0369a1)",
                      color: "#fff",
                      padding: "7px 14px",
                      borderRadius: 8,
                      fontSize: "0.85rem",
                      textDecoration: "none",
                    }}
                  >
                    <Github size={15} /> View Code
                  </a>
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        background: "rgba(255,255,255,0.08)",
                        color: "#fff",
                        padding: "7px 14px",
                        borderRadius: 8,
                        fontSize: "0.85rem",
                        textDecoration: "none",
                      }}
                    >
                      <ExternalLink size={15} /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Additional Projects */}
        <div style={{ marginTop: 42 }}>
          <h3 style={{ fontSize: "1.6rem", color: "#38bdf8", margin: "0 0 8px 0" }}>
            Additional Projects
          </h3>
          <p style={{ color: "#94a3b8", marginBottom: 20, fontSize: "0.94rem" }}>
            Additional applications, full-stack prototypes, and collaborative engineering projects.
          </p>

          <div
            style={{
              display: "grid",
              gap: 18,
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            }}
          >
            {ADDITIONAL_PROJECTS.map((p) => (
              <div
                key={p.id}
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 14,
                  padding: 18,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 12,
                }}
              >
                <div>
                  <div style={{ fontSize: "0.75rem", color: "#60a5fa", fontWeight: 600 }}>
                    {p.category} • {p.status}
                  </div>
                  <h4 style={{ color: "#fff", fontSize: "1.05rem", margin: "6px 0 4px 0" }}>
                    {p.title}
                  </h4>
                  <div style={{ color: "#94a3b8", fontSize: "0.8rem", marginBottom: 8 }}>
                    {p.ownership}
                  </div>
                  <p style={{ color: "#cbd5e1", fontSize: "0.88rem", lineHeight: 1.55, margin: "0 0 10px 0" }}>
                    {p.description}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        style={{
                          background: "rgba(255,255,255,0.05)",
                          padding: "2px 8px",
                          borderRadius: 6,
                          fontSize: "0.74rem",
                          color: "#cbd5e1",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    color: "#38bdf8",
                    textDecoration: "none",
                    fontSize: "0.88rem",
                    fontWeight: 600,
                  }}
                >
                  <Github size={14} /> GitHub Repository
                </a>
              </div>
            ))}
          </div>
        </div>

      </div>
    </motion.section>
  );
}
