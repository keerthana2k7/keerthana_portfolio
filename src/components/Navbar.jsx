import React, { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Linkedin, Menu, X } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import ThemeToggle from "./ThemeToggle";

const PRIMARY_LINKS = [
  { label: "Home", to: "/" },
  { label: "Experience", to: "/experience" },
  { label: "Projects", to: "/projects" },
  { label: "Skills", to: "/skills" },
  { label: "Community", to: "/community" },
  { label: "Honors", to: "/honors" },
];

const MORE_LINKS = [
  { label: "Certifications", to: "/certifications" },
  { label: "Education", to: "/education" },
  { label: "Blog", to: "/blog" },
  { label: "About Me", to: "/about" },
  { label: "Resume", to: "/resume" },
];

const ALL_LINKS = [...PRIMARY_LINKS, ...MORE_LINKS];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  const isMoreActive = MORE_LINKS.some(
    (l) => location.pathname === l.to || location.pathname.startsWith(`${l.to}/`)
  );

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onDocClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Primary Navigation">
        <NavLink to="/" className="brand-link" aria-label="Keerthana R Home">
          <span className="brand-mark">{PROFILE.initials}</span>
          <span className="brand-text">
            <span className="brand-name">{PROFILE.name}</span>
            <span className="brand-sub">{PROFILE.shortRole}</span>
          </span>
        </NavLink>

        {/* Desktop Links */}
        <div className="nav-desktop">
          {PRIMARY_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            >
              {l.label}
            </NavLink>
          ))}

          <div className="nav-dropdown" ref={dropdownRef}>
            <button
              type="button"
              className={`nav-dropdown-trigger${isMoreActive ? " active" : ""}`}
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              onClick={() => setDropdownOpen((v) => !v)}
            >
              More <ChevronDown size={15} />
            </button>
            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  className="nav-dropdown-menu"
                  role="menu"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                >
                  {MORE_LINKS.map((l) => (
                    <NavLink
                      key={l.to}
                      to={l.to}
                      role="menuitem"
                      className={({ isActive }) =>
                        `nav-dropdown-item${isActive ? " active" : ""}`
                      }
                    >
                      {l.label}
                    </NavLink>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="nav-actions">
          <ThemeToggle />
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-linkedin nav-linkedin-desktop"
          >
            <Linkedin size={15} /> Connect on LinkedIn
          </a>
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            <div className="mobile-drawer-header">
              <span className="brand-name">{PROFILE.name}</span>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <ThemeToggle />
                <button
                  type="button"
                  className="mobile-menu-toggle"
                  style={{ display: "inline-flex" }}
                  aria-label="Close navigation menu"
                  onClick={() => setMobileOpen(false)}
                >
                  <X size={20} />
                </button>
              </div>
            </div>
            {ALL_LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) => `mobile-nav-link${isActive ? " active" : ""}`}
              >
                {l.label}
              </NavLink>
            ))}
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-linkedin"
              style={{ marginTop: 14, width: "100%", padding: "12px 16px" }}
            >
              <Linkedin size={16} /> Connect on LinkedIn
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
