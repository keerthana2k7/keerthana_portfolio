import React from "react";
import { motion } from "framer-motion";
import { FaBriefcase, FaGraduationCap, FaUniversity, FaUsers } from "react-icons/fa";
import {
  COMMUNITY_AND_LEADERSHIP,
  EDUCATION,
  INTERNSHIPS,
  PROFILE,
} from "../data/portfolioData";
import photo from "../../public/photo.jpg";

const AboutMe = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "radial-gradient(circle at top, #0d0d0d, #000)",
        color: "white",
        padding: "3rem 1rem",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.7 }}
        style={{
          width: "100%",
          maxWidth: "1100px",
          textAlign: "left",
          marginTop: "1rem",
          lineHeight: 1.8,
          background: "rgba(255,255,255,0.04)",
          padding: "2.5rem 2.5rem",
          borderRadius: "18px",
          boxShadow: "0 0 25px rgba(0, 150, 255, 0.08)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1.8rem",
            flexWrap: "wrap",
            marginBottom: "1.4rem",
          }}
        >
          <img
            src={photo}
            alt="Keerthana R"
            style={{
              width: 112,
              height: 112,
              borderRadius: "50%",
              objectFit: "cover",
              border: "2px solid var(--accent)",
              boxShadow: "0 0 22px rgba(0, 150, 255, 0.2)",
              flexShrink: 0,
            }}
          />
          <div style={{ flex: 1, minWidth: 240 }}>
            <h2
              style={{
                fontSize: "2.2rem",
                margin: "0 0 0.5rem 0",
                background: "linear-gradient(90deg, var(--accent), var(--accent-2))",
                WebkitBackgroundClip: "text",
                color: "transparent",
                fontWeight: 800,
              }}
            >
              About Me
            </h2>
            <p style={{ fontSize: "1.06rem", color: "rgba(255,255,255,0.92)", margin: 0 }}>
              I am <strong>{PROFILE.name}</strong> — a <strong>B.E. Computer Science and Engineering</strong> undergraduate at{" "}
              <strong>Kongu Engineering College</strong> (CGPA: 8.00/10, expected graduation June 2028) and an{" "}
              <strong>AWS Certified Solutions Architect – Associate (SAA-C03)</strong>.
            </p>
          </div>
        </div>

        <p style={{ fontSize: "1.02rem", color: "rgba(255,255,255,0.82)", marginBottom: "1rem" }}>
          I am currently a college student with no active employment or internship role. I have completed two internships:
          a 6-month <strong>Java Backend Internship at Zoho Corporation</strong> (Dec 2025 – May 2026) and an{" "}
          <strong>AI Prompt Engineering Internship at Virdhi Tech Lab Pvt. Ltd.</strong> (Jun 2026 – Jul 2026).
        </p>

        <p style={{ fontSize: "1.02rem", color: "rgba(255,255,255,0.82)", marginBottom: "2rem" }}>
          My project work focuses on backend engineering, relational database design, full-stack web development, and cloud-ready
          architectures—including <strong>EduCloud</strong> (Spring Boot + React), <strong>RVKS Farm Management System</strong>{" "}
          (Flask + PWA), and <strong>Smart Canteen System</strong> (Java Swing + JDBC + MySQL). Outside coursework, I contribute
          to open-source initiatives like <strong>TNEBooks</strong> and participate actively in the{" "}
          <strong>Tamil Nadu Java User Group (TNJUG)</strong> and Kongu Engineering College’s Open Source Lab.
        </p>

        {/* Internship Experience */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginTop: "2.2rem" }}
        >
          <h3
            style={{
              fontSize: "1.55rem",
              marginBottom: "1.2rem",
              background: "linear-gradient(90deg, var(--accent), var(--accent-2))",
              WebkitBackgroundClip: "text",
              color: "transparent",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <FaBriefcase color="var(--accent)" /> Internship Experience (Completed)
          </h3>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
            {INTERNSHIPS.map((intern) => (
              <motion.div
                key={intern.id}
                whileHover={{ scale: 1.01, boxShadow: "0 0 25px rgba(0, 150, 255, 0.15)" }}
                transition={{ duration: 0.25 }}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  borderRadius: "14px",
                  padding: "1.5rem 1.8rem",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                  <h4 style={{ color: "var(--accent-2)", fontSize: "1.18rem", margin: 0, fontWeight: 700 }}>
                    {intern.role} — {intern.company}
                  </h4>
                  <span style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
                    {intern.duration} • {intern.status}
                  </span>
                </div>
                <ul
                  style={{
                    color: "rgba(255,255,255,0.82)",
                    fontSize: "0.95rem",
                    paddingLeft: "1.2rem",
                    margin: "10px 0 0 0",
                    lineHeight: 1.65,
                  }}
                >
                  {intern.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginTop: "2.8rem" }}
        >
          <h3
            style={{
              fontSize: "1.55rem",
              marginBottom: "1.2rem",
              background: "linear-gradient(90deg, var(--accent), var(--accent-2))",
              WebkitBackgroundClip: "text",
              color: "transparent",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <FaGraduationCap color="var(--accent)" /> Education
          </h3>

          {EDUCATION.map((edu) => (
            <div
              key={edu.institution}
              style={{
                background: "rgba(255,255,255,0.03)",
                borderRadius: "14px",
                padding: "1.5rem 1.8rem",
                border: "1px solid rgba(255,255,255,0.08)",
                display: "flex",
                alignItems: "center",
                gap: "1.2rem",
                flexWrap: "wrap",
              }}
            >
              <FaUniversity size={36} color="var(--accent-2)" />
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                  <h4 style={{ color: "var(--accent-2)", margin: 0, fontSize: "1.18rem" }}>
                    {edu.degree}
                  </h4>
                  <span style={{ color: "var(--muted)", fontSize: "0.9rem" }}>{edu.graduation}</span>
                </div>
                <p style={{ color: "rgba(255,255,255,0.88)", margin: "4px 0" }}>
                  <strong>{edu.institution}</strong>
                </p>
                <p style={{ color: "#38bdf8", margin: 0, fontWeight: 600 }}>CGPA: {edu.cgpa}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Open Source & Leadership */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginTop: "2.8rem" }}
        >
          <h3
            style={{
              fontSize: "1.55rem",
              marginBottom: "1.2rem",
              background: "linear-gradient(90deg, var(--accent), var(--accent-2))",
              WebkitBackgroundClip: "text",
              color: "transparent",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <FaUsers color="var(--accent)" /> Open Source &amp; Leadership
          </h3>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1rem" }}>
            {COMMUNITY_AND_LEADERSHIP.map((act) => (
              <motion.div
                key={act.title}
                whileHover={{ y: -3, borderColor: "var(--accent)" }}
                style={{
                  background: "rgba(255,255,255,0.02)",
                  padding: "1.2rem",
                  borderRadius: 12,
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div style={{ fontSize: "0.75rem", color: "#38bdf8", fontWeight: 700, textTransform: "uppercase" }}>
                  {act.role}
                </div>
                <h5 style={{ margin: "4px 0 6px 0", color: "#fff", fontSize: "1rem" }}>{act.title}</h5>
                <p style={{ margin: 0, color: "rgba(255,255,255,0.75)", fontSize: "0.9rem", lineHeight: 1.5 }}>
                  {act.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AboutMe;
