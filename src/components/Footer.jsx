import React from "react";
import { Github, Linkedin } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          © {new Date().getFullYear()} {PROFILE.name} — {PROFILE.degree}, {PROFILE.institution}
        </div>
        <div className="footer-links">
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
            <Github size={15} /> GitHub
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
            <Linkedin size={15} /> Connect on LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
