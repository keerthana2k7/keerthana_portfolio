import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  Briefcase,
  Code2,
  ShieldCheck,
  Trophy,
  Users,
} from "lucide-react";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  COMMUNITY_AND_LEADERSHIP,
  INTERNSHIPS,
} from "../data/portfolioData";

export default function Certificates() {
  const [tab, setTab] = useState("certifications");

  const tabLabels = [
    { key: "certifications", label: "Certifications" },
    { key: "internships", label: "Completed Internships" },
    { key: "achievements", label: "Awards & Hackathons" },
    { key: "community", label: "Open Source & Leadership" },
  ];

  return (
    <section className="container" style={{ padding: "40px 20px" }}>
      <div
        className="card"
        style={{
          background: "rgba(255, 255, 255, 0.03)",
          borderRadius: 16,
          padding: "36px 28px",
          border: "1px solid rgba(255, 255, 255, 0.06)",
        }}
      >
        <h2 style={{ fontSize: "2rem", color: "#38bdf8", margin: "0 0 6px 0", fontWeight: 700 }}>
          Certifications &amp; Achievements
        </h2>
        <p style={{ color: "#94a3b8", marginBottom: 24, fontSize: "0.98rem", lineHeight: 1.6 }}>
          Industry certifications, completed internships, hackathon recognition, and technical community leadership.
        </p>

        {/* Tab Buttons */}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 28 }}>
          {tabLabels.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              style={{
                padding: "10px 18px",
                borderRadius: 10,
                border: "1px solid " + (tab === t.key ? "var(--accent-2)" : "rgba(255,255,255,0.08)"),
                cursor: "pointer",
                background:
                  tab === t.key
                    ? "linear-gradient(90deg, var(--accent), var(--accent-2))"
                    : "rgba(255,255,255,0.04)",
                color: "#fff",
                fontWeight: 600,
                fontSize: "0.92rem",
                transition: "all 0.25s ease",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {tab === "certifications" && (
            <motion.div
              key="certifications"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: 22,
              }}
            >
              {CERTIFICATIONS.map((c) => {
                const accent = c.featured ? "#f59e0b" : "#38bdf8";
                return (
                  <div
                    key={c.id}
                    style={{
                      background: c.featured
                        ? "linear-gradient(145deg, rgba(245,158,11,0.12), rgba(15,23,42,0.94))"
                        : "linear-gradient(145deg, rgba(20,24,33,0.88), rgba(12,14,20,0.94))",
                      borderRadius: 16,
                      padding: 24,
                      border: `1px solid ${accent}44`,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: 14,
                    }}
                  >
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                        <div
                          style={{
                            width: 46,
                            height: 46,
                            borderRadius: 12,
                            background: `${accent}1A`,
                            border: `1px solid ${accent}44`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: accent,
                          }}
                        >
                          <ShieldCheck size={24} />
                        </div>
                        <span
                          style={{
                            fontSize: "0.74rem",
                            fontWeight: 700,
                            textTransform: "uppercase",
                            padding: "4px 10px",
                            borderRadius: 999,
                            background: `${accent}18`,
                            color: accent,
                            border: `1px solid ${accent}44`,
                          }}
                        >
                          {c.featured ? "Featured • AWS" : c.type}
                        </span>
                      </div>
                      <h3 style={{ fontSize: "1.2rem", color: "#fff", margin: "0 0 6px 0" }}>{c.title}</h3>
                      <div style={{ fontSize: "0.92rem", color: "#cbd5e1", marginBottom: 10 }}>
                        <strong>Issuer:</strong> {c.issuer}
                        {c.examCode && (
                          <>
                            <br />
                            <strong>Exam Code:</strong> {c.examCode}
                          </>
                        )}
                        <br />
                        <strong>Issued:</strong> {c.issued}
                      </div>
                      <p style={{ fontSize: "0.9rem", color: "#94a3b8", lineHeight: 1.6, margin: 0 }}>
                        {c.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}

          {tab === "internships" && (
            <motion.div
              key="internships"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: 22,
              }}
            >
              {INTERNSHIPS.map((intern) => (
                <div
                  key={intern.id}
                  style={{
                    background: "linear-gradient(145deg, rgba(20,24,33,0.88), rgba(12,14,20,0.94))",
                    borderRadius: 16,
                    padding: 24,
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                    <Briefcase size={24} color="#38bdf8" />
                    <span style={{ fontSize: "0.74rem", padding: "4px 10px", borderRadius: 999, border: "1px solid rgba(148,163,184,0.35)", color: "#cbd5e1" }}>
                      {intern.status}
                    </span>
                  </div>
                  <h3 style={{ color: "#fff", margin: "0 0 4px 0", fontSize: "1.18rem" }}>{intern.role}</h3>
                  <div style={{ color: "#60a5fa", fontSize: "0.92rem", marginBottom: 10 }}>
                    {intern.company} • {intern.duration}
                  </div>
                  <ul style={{ color: "#cbd5e1", fontSize: "0.9rem", paddingLeft: 18, margin: 0, lineHeight: 1.65 }}>
                    {intern.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          )}

          {tab === "achievements" && (
            <motion.div
              key="achievements"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              style={{ display: "flex", flexDirection: "column", gap: 22 }}
            >
              {[
                { title: "Awards", icon: Award, accent: "#f59e0b", items: ACHIEVEMENTS.awards },
                { title: "Pre-Finalist & Finalist Positions", icon: Trophy, accent: "#38bdf8", items: ACHIEVEMENTS.finalists },
                { title: "Hackathon Participation", icon: Code2, accent: "#10b981", items: ACHIEVEMENTS.participation },
              ].map((group) => {
                const Icon = group.icon;
                return (
                  <div key={group.title}>
                    <h3 style={{ color: group.accent, fontSize: "1.15rem", margin: "0 0 12px 0", display: "flex", alignItems: "center", gap: 8 }}>
                      <Icon size={18} /> {group.title}
                    </h3>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 14 }}>
                      {group.items.map((item) => (
                        <div
                          key={item.title}
                          style={{
                            background: "rgba(255,255,255,0.03)",
                            border: `1px solid ${group.accent}33`,
                            borderRadius: 12,
                            padding: 16,
                          }}
                        >
                          <span style={{ fontSize: "0.72rem", fontWeight: 700, color: group.accent, textTransform: "uppercase" }}>
                            {item.label}
                          </span>
                          <div style={{ color: "#fff", fontWeight: 600, fontSize: "0.98rem", marginTop: 4 }}>{item.title}</div>
                          <div style={{ color: "#94a3b8", fontSize: "0.86rem", marginTop: 2 }}>{item.org}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}

          {tab === "community" && (
            <motion.div
              key="community"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: 16,
              }}
            >
              {COMMUNITY_AND_LEADERSHIP.map((item) => (
                <div
                  key={item.title}
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 14,
                    padding: 18,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#38bdf8", fontSize: "0.78rem", fontWeight: 700, textTransform: "uppercase" }}>
                    <Users size={15} /> {item.role}
                  </div>
                  <h4 style={{ color: "#fff", margin: "6px 0 4px 0", fontSize: "1.02rem" }}>{item.title}</h4>
                  <div style={{ color: "#94a3b8", fontSize: "0.84rem", marginBottom: 6 }}>{item.org}</div>
                  <p style={{ color: "#cbd5e1", fontSize: "0.88rem", lineHeight: 1.55, margin: 0 }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
