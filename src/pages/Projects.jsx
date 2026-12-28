import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import {
  ADDITIONAL_PROJECTS,
  FEATURED_PROJECTS,
  PROJECT_CATEGORIES,
} from "../data/portfolioData";

export default function Projects() {
  const [category, setCategory] = useState("All");

  // Only show categories that contain at least one genuine project
  const availableCategories = useMemo(() => {
    const all = [...FEATURED_PROJECTS, ...ADDITIONAL_PROJECTS];
    return PROJECT_CATEGORIES.filter(
      (cat) => cat === "All" || all.some((p) => p.categories.includes(cat))
    );
  }, []);

  const filteredFeatured =
    category === "All"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.categories.includes(category));

  const filteredAdditional =
    category === "All"
      ? ADDITIONAL_PROJECTS
      : ADDITIONAL_PROJECTS.filter((p) => p.categories.includes(category));

  return (
    <motion.div
      className="page-container"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <header className="page-header">
        <span className="page-eyebrow">Engineering Portfolio</span>
        <h1 className="page-title">Projects</h1>
        <p className="page-subtitle">
          Backend systems, full-stack applications, and Java software built around clean architecture, relational databases, and application security.
        </p>
      </header>

      <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
        {availableCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={category === cat}
            className={`filter-btn${category === cat ? " active" : ""}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredFeatured.length > 0 && (
        <section style={{ marginBottom: 42 }}>
          <div className="section-heading">
            <h2 className="section-title">Featured Projects</h2>
          </div>
          <div className="grid-auto">
            {filteredFeatured.map((p) => (
              <article
                key={p.slug}
                className="surface-card surface-card-interactive"
                style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}
              >
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
                    <span className="status-badge sky">{p.categories[0]}</span>
                    <span className="status-badge">{p.status.startsWith("In Progress") ? "In Progress" : p.status}</span>
                  </div>
                  <h3 style={{ margin: "0 0 8px 0", fontSize: "1.25rem", color: "#f8fafc" }}>
                    {p.title}
                  </h3>
                  <p style={{ margin: "0 0 14px 0", color: "var(--text-secondary)", fontSize: "0.94rem", lineHeight: 1.6 }}>
                    {p.shortSummary}
                  </p>
                  <div className="tag-list">
                    {p.tech.slice(0, 7).map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ display: "flex", gap: 10, flexWrap: "wrap", borderTop: "1px solid var(--border)", paddingTop: 14 }}>
                  <Link to={`/projects/${p.slug}`} className="btn btn-primary" style={{ padding: "8px 14px", fontSize: "0.86rem" }}>
                    Project Details <ArrowRight size={14} />
                  </Link>
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                    style={{ padding: "8px 14px", fontSize: "0.86rem" }}
                  >
                    <Github size={14} /> GitHub
                  </a>
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                      style={{ padding: "8px 14px", fontSize: "0.86rem" }}
                    >
                      <ExternalLink size={14} /> Live Demo
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {filteredAdditional.length > 0 && (
        <section>
          <div className="section-heading">
            <h2 className="section-title">Additional Projects</h2>
          </div>
          <div className="grid-auto">
            {filteredAdditional.map((p) => (
              <article
                key={p.slug}
                className="surface-card"
                style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14 }}
              >
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
                    <span className="status-badge">{p.ownership}</span>
                    <span className="status-badge">{p.status}</span>
                  </div>
                  <h3 style={{ margin: "0 0 8px 0", fontSize: "1.1rem", color: "#f8fafc" }}>
                    {p.title}
                  </h3>
                  <p style={{ margin: "0 0 12px 0", color: "var(--muted)", fontSize: "0.9rem", lineHeight: 1.6 }}>
                    {p.summary}
                  </p>
                  <div className="tag-list">
                    {p.tech.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: 6, fontWeight: 600, fontSize: "0.88rem" }}
                >
                  <Github size={14} /> View Repository
                </a>
              </article>
            ))}
          </div>
        </section>
      )}
    </motion.div>
  );
}
