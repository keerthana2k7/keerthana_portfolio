import React from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { HONORS } from "../data/portfolioData";

export default function HonorDetail() {
  const { slug } = useParams();
  const honor = HONORS.find((h) => h.slug === slug);

  if (!honor) {
    return (
      <div className="page-container">
        <div className="surface-card">
          <h1 className="page-title" style={{ fontSize: "1.8rem" }}>Achievement not found</h1>
          <Link to="/honors" className="btn btn-primary" style={{ marginTop: 12 }}>
            <ArrowLeft size={15} /> Back to Honors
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
      <Link to="/honors" className="back-link">
        <ArrowLeft size={16} /> Back to Honors &amp; Achievements
      </Link>

      <header className="page-header">
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
          <span className={`status-badge ${honor.category === "Award" ? "amber" : "sky"}`}>
            {honor.category}
          </span>
          {honor.date && (
            <span className="status-badge">{honor.date}</span>
          )}
        </div>
        <h1 className="page-title">{honor.title}</h1>
        <p className="page-subtitle">{honor.organizer}</p>
      </header>

      <div style={{ display: "grid", gap: 18 }}>
        <section className="detail-section">
          <h2>Overview</h2>
          <p>{honor.summary}</p>
        </section>
        <section className="detail-section">
          <h2>My Contribution</h2>
          <p>{honor.contribution}</p>
        </section>
      </div>
    </motion.div>
  );
}
