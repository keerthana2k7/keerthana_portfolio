import React from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "../data/portfolioData";

export default function BlogDetail() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="page-container">
        <div className="surface-card">
          <h1 className="page-title" style={{ fontSize: "1.8rem" }}>Article not found</h1>
          <Link to="/blog" className="btn btn-primary" style={{ marginTop: 12 }}>
            <ArrowLeft size={15} /> Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <motion.div
      className="page-container"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Link to="/blog" className="back-link">
        <ArrowLeft size={16} /> Back to Blog
      </Link>

      <article className="surface-card" style={{ marginBottom: 28 }}>
        <span className="status-badge sky" style={{ marginBottom: 12 }}>
          {post.category}
        </span>
        <h1 className="page-title">{post.title}</h1>
        <div style={{ display: "grid", gap: 16, marginTop: 18 }}>
          {post.content.map((para, i) => (
            <p key={i} style={{ margin: 0, color: "var(--text-secondary)", fontSize: "1.02rem", lineHeight: 1.8 }}>
              {para}
            </p>
          ))}
        </div>
      </article>

      <section>
        <h2 className="section-title" style={{ marginBottom: 14 }}>Related Articles</h2>
        <div className="grid-2">
          {related.map((r) => (
            <Link
              key={r.slug}
              to={`/blog/${r.slug}`}
              className="surface-card surface-card-interactive"
              style={{ textDecoration: "none" }}
            >
              <span className="status-badge" style={{ marginBottom: 8 }}>{r.category}</span>
              <h3 style={{ margin: "0 0 6px 0", color: "#f8fafc" }}>{r.title}</h3>
              <span style={{ color: "var(--accent)", fontSize: "0.86rem", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 4 }}>
                Read <ArrowRight size={13} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
