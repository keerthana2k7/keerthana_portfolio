import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="page-container">
      <div className="surface-card">
        <span className="page-eyebrow">404</span>
        <h1 className="page-title" style={{ fontSize: "2rem" }}>Page not found</h1>
        <p className="page-subtitle" style={{ marginBottom: 20 }}>
          The page you requested does not exist.
        </p>
        <Link to="/" className="btn btn-primary">
          <ArrowLeft size={15} /> Back to Home
        </Link>
      </div>
    </div>
  );
}
