import React from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Cloud,
  Code2,
  Cpu,
  Database,
  Layout,
  Server,
  Wrench,
} from "lucide-react";
import { SKILL_CATEGORIES } from "../data/portfolioData";

const CATEGORY_ICONS = {
  "Programming Languages": Code2,
  "Backend Development": Server,
  "Frontend Development": Layout,
  Databases: Database,
  "Cloud Computing": Cloud,
  "DevOps and Developer Tools": Wrench,
  "Artificial Intelligence": Brain,
  "Core Computer Science": Cpu,
};

export default function Skills() {
  return (
    <motion.div
      className="page-container"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <header className="page-header">
        <span className="page-eyebrow">Technical Toolkit</span>
        <h1 className="page-title">Skills</h1>
        <p className="page-subtitle">
          Languages, frameworks, databases, cloud services, developer tools, and core computer science foundations I work with.
        </p>
      </header>

      <div className="grid-auto">
        {SKILL_CATEGORIES.map((group) => {
          const Icon = CATEGORY_ICONS[group.title] || Code2;
          return (
            <section key={group.title} className="surface-card">
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <Icon size={20} color="var(--accent)" />
                <h2 style={{ margin: 0, fontSize: "1.1rem", color: "var(--text)" }}>
                  {group.title}
                </h2>
              </div>
              <div className="tag-list">
                {group.items.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </motion.div>
  );
}
