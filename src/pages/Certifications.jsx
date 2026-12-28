import React from "react";
import { motion } from "framer-motion";
import { Calendar, ShieldCheck } from "lucide-react";
import { CERTIFICATIONS } from "../data/portfolioData";

export default function Certifications() {
  return (
    <motion.div
      className="page-container"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <header className="page-header">
        <span className="page-eyebrow">Credentials</span>
        <h1 className="page-title">Certifications</h1>
        <p className="page-subtitle">
          Cloud architecture certification and professional technical training.
        </p>
      </header>

      <div className="grid-2">
        {CERTIFICATIONS.map((cert) => (
          <article
            key={cert.id}
            className={`surface-card${cert.featured ? " aws-spotlight" : ""}`}
            style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 16 }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: cert.featured ? "flex-end" : "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 8,
                  marginBottom: 10,
                }}
              >
                {!cert.featured && (
                  <span className="status-badge sky">
                    <ShieldCheck size={14} /> Professional Training
                  </span>
                )}
                <span className="status-badge">
                  <Calendar size={12} /> {cert.issued}
                </span>
              </div>

              <h2 style={{ margin: "0 0 6px 0", fontSize: "1.35rem", color: "#f8fafc" }}>
                {cert.title}
              </h2>
              <p style={{ margin: "0 0 12px 0", color: cert.featured ? "#fbbf24" : "var(--accent)", fontWeight: 600 }}>
                {cert.issuer}
                {cert.examCode ? ` • Exam Code: ${cert.examCode}` : ""}
              </p>
              <p style={{ margin: "0 0 14px 0", color: "var(--text-secondary)", fontSize: "0.94rem" }}>
                {cert.summary}
              </p>
              <div className="tag-list">
                {cert.topics.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </motion.div>
  );
}
