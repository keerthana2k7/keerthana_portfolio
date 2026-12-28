import React from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Award, MapPin, Users } from "lucide-react";
import { COMMUNITY_EVENTS } from "../data/portfolioData";

function roleBadgeClass(role) {
  if (role.includes("Presenter")) return "sky";
  if (role.includes("Award")) return "amber";
  if (role.includes("Contributor")) return "emerald";
  return "";
}

export default function CommunityDetail() {
  const { slug } = useParams();
  const evt = COMMUNITY_EVENTS.find((e) => e.slug === slug);

  if (!evt) {
    return (
      <div className="page-container">
        <div className="surface-card">
          <h1 className="page-title" style={{ fontSize: "1.8rem" }}>Event not found</h1>
          <Link to="/community" className="btn btn-primary" style={{ marginTop: 12 }}>
            <ArrowLeft size={15} /> Back to Community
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
      <Link to="/community" className="back-link">
        <ArrowLeft size={16} /> Back to Community
      </Link>

      <header className="page-header">
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
          <span className={`status-badge ${roleBadgeClass(evt.role)}`}>{evt.role}</span>
          {evt.venue && (
            <span className="status-badge">
              <MapPin size={12} /> {evt.venue}
            </span>
          )}
          <span className="status-badge">
            <Users size={12} /> {evt.organizer}
          </span>
        </div>
        <h1 className="page-title">{evt.title}</h1>
        <p className="page-subtitle">{evt.overview}</p>
      </header>

      <div style={{ display: "grid", gap: 18 }}>
        {evt.recognition && (
          <section className="detail-section aws-spotlight">
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <Award size={18} color="#fbbf24" />
              <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "#fbbf24", textTransform: "uppercase" }}>
                {evt.recognition.label}
              </span>
            </div>
            <h2 style={{ margin: "0 0 6px 0", color: "#fff" }}>{evt.recognition.title}</h2>
            <p>{evt.recognition.detail}</p>
          </section>
        )}

        {evt.contributions && evt.contributions.length > 0 && (
          <section className="detail-section">
            <h2>{evt.contributionsHeading || "My Contributions"}</h2>
            <ul>
              {evt.contributions.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        {evt.sessions && evt.sessions.length > 0 && (
          <section className="detail-section">
            <h2>Technical Sessions</h2>
            <div style={{ display: "grid", gap: 16, marginTop: 12 }}>
              {evt.sessions.map((session) => (
                <div
                  key={`${session.speaker}-${session.title}`}
                  style={{
                    background: "rgba(255,255,255,0.025)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius-sm)",
                    padding: "14px 16px",
                  }}
                >
                  <div style={{ color: "var(--accent)", fontWeight: 600, fontSize: "0.9rem" }}>
                    {session.speaker}
                  </div>
                  <h3 style={{ margin: "2px 0 8px 0", fontSize: "1.02rem", color: "#f8fafc" }}>
                    {session.title}
                  </h3>
                  {session.topics && session.topics.length > 0 && (
                    <div className="tag-list">
                      {session.topics.map((t) => (
                        <span key={t} className="tag">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {evt.mentors && evt.mentors.length > 0 && (
          <section className="detail-section">
            <h2>{evt.mentorsHeading || "Mentors & Supporters"}</h2>
            <ul>
              {evt.mentors.map((person) => (
                <li key={person}>{person}</li>
              ))}
            </ul>
          </section>
        )}

        {evt.acknowledgements && (
          <section className="detail-section">
            <h2>Acknowledgements</h2>
            <p>{evt.acknowledgements}</p>
          </section>
        )}

        {evt.learnings && evt.learnings.length > 0 && (
          <section className="detail-section">
            <h2>Key Learning Outcomes</h2>
            {evt.learningsNote && (
              <p style={{ marginBottom: 10, color: "var(--muted)", fontSize: "0.9rem" }}>
                {evt.learningsNote}
              </p>
            )}
            <div className="tag-list">
              {evt.learnings.map((l) => (
                <span key={l} className="tag">
                  {l}
                </span>
              ))}
            </div>
          </section>
        )}
      </div>
    </motion.div>
  );
}
