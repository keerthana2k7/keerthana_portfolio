import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Award, BookmarkCheck, Code2, Trophy } from "lucide-react";
import { HONORS } from "../data/portfolioData";

const GROUPS = [
  { key: "Award", title: "Awards", icon: Award, badge: "amber" },
  {
    key: "Professional Recognition",
    title: "Professional Recognition",
    icon: BookmarkCheck,
    badge: "sky",
  },
  { key: "Pre-Finalist", title: "National Pre-Finalist", icon: Trophy, badge: "sky" },
  { key: "Finalist", title: "Finalist Positions", icon: Trophy, badge: "sky" },
  { key: "Participation", title: "Hackathon Participation", icon: Code2, badge: "" },
];

export default function Honors() {
  return (
    <motion.div
      className="page-container"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <header className="page-header">
        <span className="page-eyebrow">Recognition</span>
        <h1 className="page-title">Honors &amp; Achievements</h1>
        <p className="page-subtitle">
          Competitive awards, professional recognitions, hackathon finalist finishes, and participation.
        </p>
      </header>

      <div style={{ display: "grid", gap: 36 }}>
        {GROUPS.map((g) => {
          const items = HONORS.filter((h) => h.category === g.key);
          if (items.length === 0) return null;
          const Icon = g.icon;
          return (
            <section key={g.key}>
              <div className="section-heading">
                <h2 className="section-title">
                  <Icon size={20} color="var(--accent)" /> {g.title}
                </h2>
              </div>
              <div className="grid-auto">
                {items.map((item) => (
                  <article
                    key={item.slug}
                    className={`surface-card surface-card-interactive${
                      item.category === "Award" ? " aws-spotlight" : ""
                    }`}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: 14,
                    }}
                  >
                    <div>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          gap: 8,
                          flexWrap: "wrap",
                          marginBottom: 10,
                        }}
                      >
                        <span className={`status-badge ${g.badge}`}>{item.category}</span>
                        {item.date && <span className="status-badge">{item.date}</span>}
                      </div>
                      <h3 style={{ margin: "0 0 6px 0", fontSize: "1.14rem", color: "#f8fafc" }}>
                        {item.title}
                      </h3>
                      <p
                        style={{
                          margin: "0 0 8px 0",
                          color: item.category === "Award" ? "#fbbf24" : "var(--accent)",
                          fontSize: "0.86rem",
                          fontWeight: 600,
                        }}
                      >
                        {item.organizer}
                      </p>
                      <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.9rem" }}>
                        {item.summary}
                      </p>
                    </div>
                    <Link
                      to={`/honors/${item.slug}`}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 5,
                        fontSize: "0.86rem",
                        fontWeight: 600,
                      }}
                    >
                      View details <ArrowRight size={14} />
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </motion.div>
  );
}
