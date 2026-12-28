import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BLOG_CATEGORIES, BLOG_POSTS } from "../data/portfolioData";

export default function Blog() {
  const [category, setCategory] = useState("All");

  const filtered =
    category === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === category);

  return (
    <motion.div
      className="page-container"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <header className="page-header">
        <span className="page-eyebrow">Reflections &amp; Notes</span>
        <h1 className="page-title">Blog</h1>
        <p className="page-subtitle">
          Engineering notes and reflections from projects, internships, hackathons, and developer community work.
        </p>
      </header>

      <div className="filter-bar" role="tablist" aria-label="Filter articles by category">
        {BLOG_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={category === cat}
            className={`filter-btn${category === cat ? " active" : ""}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid-2">
        {filtered.map((post) => (
          <article
            key={post.slug}
            className="surface-card surface-card-interactive"
            style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 16 }}
          >
            <div>
              <span className="status-badge sky" style={{ marginBottom: 10 }}>
                {post.category}
              </span>
              <h2 style={{ margin: "0 0 8px 0", fontSize: "1.25rem", color: "#f8fafc" }}>
                {post.title}
              </h2>
              <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.94rem" }}>
                {post.excerpt}
              </p>
            </div>
            <Link
              to={`/blog/${post.slug}`}
              style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: "0.88rem", fontWeight: 600 }}
            >
              Read article <ArrowRight size={14} />
            </Link>
          </article>
        ))}
      </div>
    </motion.div>
  );
}
