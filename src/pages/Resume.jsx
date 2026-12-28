import React from "react";
import { motion } from "framer-motion";
import {
  Award,
  Briefcase,
  Code,
  Download,
  ExternalLink,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  FEATURED_PROJECTS,
  INTERNSHIPS,
  PROFILE,
  SKILL_CATEGORIES,
} from "../data/portfolioData";

export default function Resume() {
  return (
    <section className="container" style={{ padding: "50px 20px" }}>
      <motion.div
        className="card"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          background: "#0b0b0b",
          borderRadius: 16,
          padding: "36px 26px",
          color: "#e5e5e5",
          boxShadow: "0 0 25px rgba(0, 153, 255, 0.08)",
          border: "1px solid rgba(255, 255, 255, 0.06)",
        }}
      >
        <h2 style={{ fontSize: 30, color: "#38bdf8", margin: "0 0 8px 0", fontWeight: 700 }}>
          Resume
        </h2>
        <p style={{ color: "#94a3b8", marginBottom: 26 }}>
          Overview of education, internship experience, certifications, projects, and technical skills.
        </p>

        {/* Profile Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: 20,
            background: "rgba(255,255,255,0.03)",
            padding: "22px",
            borderRadius: 14,
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div>
            <h3 style={{ fontSize: 24, color: "#38bdf8", margin: "0 0 6px 0", fontWeight: 800 }}>
              {PROFILE.name}
            </h3>
            <p style={{ margin: "4px 0", fontSize: 15, color: "#e2e8f0", fontWeight: 600 }}>
              {PROFILE.headline}
            </p>
            <p style={{ margin: "4px 0", fontSize: 14, color: "#94a3b8" }}>
              {PROFILE.statusNote}
            </p>
            <p style={{ margin: "6px 0 0 0", fontSize: 14, color: "#38bdf8" }}>
              <a href={`mailto:${PROFILE.email}`} style={{ color: "#38bdf8", textDecoration: "none" }}>
                {PROFILE.email}
              </a>
            </p>
          </div>

          <div
            style={{
              background: "linear-gradient(135deg, rgba(56,189,248,0.12), #0b0b0b)",
              borderRadius: 12,
              padding: "16px 18px",
              border: "1px solid rgba(56,189,248,0.28)",
              maxWidth: 540,
              fontSize: 14,
              lineHeight: 1.6,
            }}
          >
            <strong style={{ color: "#38bdf8" }}>Professional Summary</strong>
            <p style={{ marginTop: 6, color: "#cbd5e1", marginBottom: 0 }}>{PROFILE.summary}</p>
          </div>
        </div>

        {/* Education */}
        <div
          style={{
            marginTop: 24,
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 14,
            padding: 22,
            background: "rgba(255,255,255,0.02)",
          }}
        >
          <h4 style={{ fontSize: 19, color: "#38bdf8", margin: "0 0 12px 0", display: "flex", alignItems: "center", gap: 8 }}>
            <GraduationCap size={20} /> Education
          </h4>
          {EDUCATION.map((edu) => (
            <div key={edu.institution} style={{ lineHeight: 1.75 }}>
              <strong>{edu.degree}</strong> — {edu.institution} ({edu.graduation})
              <br />
              <span style={{ color: "#38bdf8", fontWeight: 600 }}>CGPA: {edu.cgpa}</span>
            </div>
          ))}
        </div>

        {/* Completed Internships */}
        <div
          style={{
            marginTop: 22,
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 14,
            padding: 22,
            background: "rgba(255,255,255,0.02)",
          }}
        >
          <h4 style={{ fontSize: 19, color: "#38bdf8", margin: "0 0 14px 0", display: "flex", alignItems: "center", gap: 8 }}>
            <Briefcase size={20} /> Internship Experience (Completed)
          </h4>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {INTERNSHIPS.map((intern) => (
              <div key={intern.id}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 6 }}>
                  <strong style={{ color: "#fff" }}>
                    {intern.role} — {intern.company}
                  </strong>
                  <span style={{ color: "#38bdf8", fontSize: 14 }}>
                    {intern.duration} ({intern.status})
                  </span>
                </div>
                <ul style={{ color: "#cbd5e1", margin: "6px 0 0 0", paddingLeft: 20, fontSize: 14, lineHeight: 1.6 }}>
                  {intern.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div
          style={{
            marginTop: 22,
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 14,
            padding: 22,
            background: "rgba(255,255,255,0.02)",
          }}
        >
          <h4 style={{ fontSize: 19, color: "#38bdf8", margin: "0 0 12px 0", display: "flex", alignItems: "center", gap: 8 }}>
            <ShieldCheck size={20} /> Certifications &amp; Professional Training
          </h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, lineHeight: 1.85, fontSize: 14 }}>
            {CERTIFICATIONS.map((c) => (
              <li key={c.id}>
                <strong style={{ color: c.featured ? "#fbbf24" : "#fff" }}>{c.title}</strong>
                {c.examCode ? ` (${c.examCode})` : ""} — {c.issuer} ({c.issued})
              </li>
            ))}
          </ul>
        </div>

        {/* Projects */}
        <div
          style={{
            marginTop: 22,
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 14,
            padding: 22,
            background: "rgba(255,255,255,0.02)",
          }}
        >
          <h4 style={{ fontSize: 19, color: "#38bdf8", margin: "0 0 12px 0", display: "flex", alignItems: "center", gap: 8 }}>
            <Code size={20} /> Featured Projects
          </h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, lineHeight: 1.75, fontSize: 14 }}>
            {FEATURED_PROJECTS.map((p) => (
              <li key={p.id} style={{ marginBottom: 10 }}>
                <strong style={{ color: "#fff" }}>{p.title}</strong>{" "}
                <span style={{ color: "#94a3b8" }}>({p.status})</span> —{" "}
                <span style={{ color: "#cbd5e1" }}>{p.description}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Achievements */}
        <div
          style={{
            marginTop: 22,
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 14,
            padding: 22,
            background: "rgba(255,255,255,0.02)",
          }}
        >
          <h4 style={{ fontSize: 19, color: "#38bdf8", margin: "0 0 12px 0", display: "flex", alignItems: "center", gap: 8 }}>
            <Award size={20} /> Achievements
          </h4>
          <ul style={{ paddingLeft: 20, margin: 0, lineHeight: 1.75, fontSize: 14, color: "#cbd5e1" }}>
            {[...ACHIEVEMENTS.awards, ...ACHIEVEMENTS.finalists, ...ACHIEVEMENTS.participation].map((a) => (
              <li key={a.title}>
                <strong>{a.label}:</strong> {a.title} — {a.org}
              </li>
            ))}
          </ul>
        </div>

        {/* Skills */}
        <div style={{ marginTop: 24 }}>
          <h4 style={{ fontSize: 19, color: "#38bdf8", marginBottom: 12 }}>Technical Skills</h4>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 12 }}>
            {SKILL_CATEGORIES.map((cat) => (
              <div
                key={cat.title}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 10,
                  padding: 12,
                  fontSize: 13,
                }}
              >
                <strong style={{ color: "#60a5fa" }}>{cat.title}</strong>
                <div style={{ color: "#cbd5e1", marginTop: 4 }}>{cat.items.join(", ")}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Profile Links */}
        <div style={{ display: "flex", justifyContent: "center", gap: 24, marginTop: 32, flexWrap: "wrap" }}>
          {[
            { name: "GitHub (keerthana2k7)", link: PROFILE.github },
            { name: "LinkedIn (keerthana-rajendran357)", link: PROFILE.linkedin },
            { name: "HackerRank", link: PROFILE.hackerrank },
            { name: "GeeksforGeeks", link: PROFILE.geeksforgeeks },
          ].map((site) => (
            <a
              key={site.name}
              href={site.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#94a3b8",
                textDecoration: "none",
                fontSize: 14,
                fontWeight: 600,
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
              }}
            >
              {site.name} <ExternalLink size={13} />
            </a>
          ))}
        </div>

        {/* Actions (mobile friendly) */}
        <div style={{ display: "flex", justifyContent: "center", gap: 14, marginTop: 26, flexWrap: "wrap" }}>
          <a
            href="./resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              border: "1px solid rgba(56,189,248,0.4)",
              color: "#38bdf8",
              padding: "11px 22px",
              borderRadius: 10,
              textDecoration: "none",
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            <ExternalLink size={16} /> Open PDF in New Tab
          </a>
          <a
            href="./resume.pdf"
            download="Keerthana_R_Resume.pdf"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "linear-gradient(90deg, #0284c7, #0369a1)",
              color: "#fff",
              padding: "11px 24px",
              borderRadius: 10,
              textDecoration: "none",
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            <Download size={16} /> Download Resume (PDF)
          </a>
        </div>

        {/* PDF Viewer */}
        <div
          style={{
            marginTop: 28,
            borderRadius: 14,
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          <iframe
            src="./resume.pdf"
            title="Keerthana R Resume"
            style={{
              width: "100%",
              height: "clamp(420px, 75vh, 760px)",
              border: "none",
              background: "#111",
              display: "block",
            }}
          />
        </div>
        <p style={{ color: "#94a3b8", fontSize: 12.5, textAlign: "center", marginTop: 10 }}>
          On mobile browsers that do not render embedded PDFs inline, use “Open PDF in New Tab” or “Download Resume (PDF)” above.
        </p>
      </motion.div>
    </section>
  );
}
