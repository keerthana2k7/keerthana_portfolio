import React from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";
import { FEATURED_PROJECTS } from "../data/portfolioData";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = FEATURED_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="page-container">
        <div className="surface-card">
          <h1 className="page-title" style={{ fontSize: "1.8rem" }}>Project not found</h1>
          <p className="page-subtitle" style={{ marginBottom: 18 }}>
            The requested project page does not exist.
          </p>
          <Link to="/projects" className="btn btn-primary">
            <ArrowLeft size={15} /> Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="page-container"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Link to="/projects" className="back-link">
        <ArrowLeft size={16} /> Back to Projects
      </Link>

      <header className="page-header">
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
          <span className="status-badge sky">{project.ownership}</span>
          <span className="status-badge">{project.status}</span>
        </div>
        <h1 className="page-title">{project.title}</h1>
        <p className="page-subtitle">{project.overview}</p>
        <div className="hero-actions" style={{ marginTop: 20 }}>
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <Github size={16} /> GitHub Repository
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <ExternalLink size={16} /> Live Demo
            </a>
          )}
        </div>
      </header>

      <div style={{ display: "grid", gap: 18 }}>
        <div className="grid-2">
          <section className="detail-section">
            <h2>Problem Statement</h2>
            <p>{project.problem}</p>
          </section>
          <section className="detail-section">
            <h2>Proposed Solution</h2>
            <p>{project.solution}</p>
          </section>
        </div>

        <section className="detail-section">
          <h2>Technology Stack</h2>
          <div className="tag-list">
            {project.tech.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
        </section>

        <section className="detail-section">
          <h2>System Architecture</h2>
          <div className="arch-flow">
            {project.architecture.map((node, i) => (
              <React.Fragment key={node}>
                <span className="arch-node">{node}</span>
                {i < project.architecture.length - 1 && (
                  <ArrowRight size={16} color="var(--muted)" aria-hidden="true" />
                )}
              </React.Fragment>
            ))}
          </div>
        </section>

        <section className="detail-section">
          <h2>Implemented Features</h2>
          <ul>
            {project.features.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </section>

        <div className="grid-2">
          <section className="detail-section">
            <h2>Database &amp; API Details</h2>
            <p>{project.dbAndApi}</p>
          </section>
          <section className="detail-section">
            <h2>Security Considerations</h2>
            <ul>
              {project.security.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </section>
        </div>

        <div className="grid-2">
          <section className="detail-section">
            <h2>My Contribution</h2>
            <p>{project.contribution}</p>
          </section>
          <section className="detail-section">
            <h2>Development Challenges</h2>
            <ul>
              {project.challenges.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </section>
        </div>

        <section className="detail-section">
          <h2>Future Improvements &amp; Planned Work</h2>
          <ul>
            {project.planned.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
    </motion.div>
  );
}
