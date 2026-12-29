import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Users } from "lucide-react";
import { COMMUNITY_EVENTS, LEADERSHIP_ROLES } from "../data/portfolioData";

function roleBadgeClass(role) {
  if (role.includes("Presenter")) return "sky";
  if (role.includes("Award")) return "amber";
  if (role.includes("Contributor")) return "emerald";
  return "";
}

export default function Community() {
  return (
    <motion.div
      className="page-container"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <header className="page-header">
        <span className="page-eyebrow">Open Source &amp; Speaking</span>
        <h1 className="page-title">Community</h1>
        <p className="page-subtitle">
          Java user group presentations, open-source discussions, technical meetups, and community memberships.
        </p>
      </header>

      <section style={{ marginBottom: 44 }}>
        <div className="section-heading">
          <h2 className="section-title">Events &amp; Presentations</h2>
        </div>

        <div className="timeline">
          {COMMUNITY_EVENTS.map((evt) => (
            <article
              key={evt.slug}
              className={`timeline-item surface-card surface-card-interactive${evt.priority ? " priority-card" : ""}`}
            >
              <span
                className={`timeline-dot${evt.priority ? " timeline-dot-priority" : ""}`}
                aria-hidden="true"
              />
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 8,
                  marginBottom: 10,
                }}
              >
                <span className={`status-badge ${roleBadgeClass(evt.role)}`}>
                  {evt.role}
                </span>
                {evt.venue && (
                  <span className="status-badge">
                    <MapPin size={12} /> {evt.venue}
                  </span>
                )}
              </div>

              <h3 className={`card-title${evt.priority ? " card-title-lg" : ""}`}>
                {evt.title}
              </h3>

              <p
                style={{
                  margin: "0 0 14px 0",
                  color: "var(--text-secondary)",
                  fontSize: "0.95rem",
                  lineHeight: 1.65,
                }}
              >
                {evt.summary}
              </p>

              {evt.topics && evt.topics.length > 0 && (
                <div className="tag-list" style={{ marginBottom: 14 }}>
                  {evt.topics.map((topic) => (
                    <span key={topic} className="tag">
                      {topic}
                    </span>
                  ))}
                </div>
              )}

              <Link
                to={`/community/${evt.slug}`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  fontSize: "0.9rem",
                  fontWeight: 600,
                }}
              >
                Read Event Details <ArrowRight size={14} />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section>
        <div className="section-heading">
          <h2 className="section-title">
            <Users size={20} color="var(--accent)" /> Leadership &amp; Memberships
          </h2>
        </div>
        <div className="grid-auto">
          {LEADERSHIP_ROLES.map((item) => (
            <article key={item.title} className="surface-card">
              <span className="status-badge sky" style={{ marginBottom: 10 }}>
                {item.role}
              </span>
              <h3 className="card-title" style={{ fontSize: "1.06rem", marginBottom: 6 }}>
                {item.title}
              </h3>
              {item.description && (
                <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.6 }}>
                  {item.description}
                </p>
              )}
            </article>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
