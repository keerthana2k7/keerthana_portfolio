import React, { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";
import { PROFILE } from "../data/portfolioData";

import githubLogo from "../../public/github.png";
import linkedinLogo from "../../public/linkedin.png";
import gmailLogo from "../../public/gmail.png";

import "../CSS/Contact.css";
import "../index.css";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    contact: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const isPlaceholder = (value) => {
    if (!value || typeof value !== "string") return true;
    const normalized = value.trim().toLowerCase();
    return (
      !normalized ||
      normalized === "your_key" ||
      normalized.startsWith("your_emailjs_") ||
      normalized.includes("placeholder")
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = form.name.trim();
    const contact = form.contact.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!name || !contact || !subject || !message) {
      setStatus("Please fill in all fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^\+?[\d\s\-()]{7,20}$/;
    if (!emailPattern.test(contact) && !phonePattern.test(contact)) {
      setStatus("Please enter a valid email address or phone number.");
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (isPlaceholder(serviceId) || isPlaceholder(templateId) || isPlaceholder(publicKey)) {
      setStatus(`Contact service is not configured. Please email ${PROFILE.email} or connect on LinkedIn.`);
      return;
    }

    setStatus("Sending...");

    emailjs
      .send(
        serviceId,
        templateId,
        {
          from_name: name,
          contact_info: contact,
          subject,
          message,
        },
        publicKey
      )
      .then(
        () => {
          setStatus("Message sent successfully.");
          setForm({ name: "", contact: "", subject: "", message: "" });
        },
        () => {
          setStatus("Failed to send. Please try again later or reach out via email.");
        }
      );
  };

  const quickLinks = [
    { img: githubLogo, title: "GitHub", link: PROFILE.github },
    { img: linkedinLogo, title: "LinkedIn", link: PROFILE.linkedin },
    { img: gmailLogo, title: "Email", link: `mailto:${PROFILE.email}` },
  ];

  return (
    <section className="contact-section">
      <motion.h1
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="contact-title"
      >
        Let’s Connect &amp; Collaborate
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        className="contact-subtitle"
      >
        Open to software engineering, Java backend, full-stack, and cloud opportunities. Reach me directly at{" "}
        <a href={`mailto:${PROFILE.email}`} style={{ color: "#38bdf8" }}>
          {PROFILE.email}
        </a>
        .
      </motion.p>

      {/* Quick Links */}
      <motion.div className="contact-links">
        {quickLinks.map((item, i) => (
          <motion.a
            key={item.title}
            href={item.link}
            aria-label={item.title}
            title={item.title}
            target={item.link.startsWith("mailto:") ? undefined : "_blank"}
            rel={item.link.startsWith("mailto:") ? undefined : "noopener noreferrer"}
            className="social-link"
            whileHover={{ scale: 1.15, rotate: 4 }}
            transition={{ type: "spring", stiffness: 250 }}
          >
            <motion.img
              src={item.img}
              alt={item.title}
              className="social-icon"
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 3 + i * 0.3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.a>
        ))}
      </motion.div>

      <div style={{ display: "flex", gap: 18, marginBottom: 24, flexWrap: "wrap", justifyContent: "center" }}>
        <a href={PROFILE.hackerrank} target="_blank" rel="noopener noreferrer" style={{ color: "#94a3b8", textDecoration: "none", fontWeight: 600 }}>
          HackerRank ↗
        </a>
        <a href={PROFILE.geeksforgeeks} target="_blank" rel="noopener noreferrer" style={{ color: "#94a3b8", textDecoration: "none", fontWeight: 600 }}>
          GeeksforGeeks ↗
        </a>
      </div>

      {/* Contact Form */}
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        className="contact-form"
      >
        <input
          type="text"
          name="name"
          aria-label="Your Name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="contact"
          aria-label="Your Email or Phone"
          placeholder="Your Email or Phone"
          value={form.contact}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="subject"
          aria-label="Subject"
          placeholder="Subject"
          value={form.subject}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          aria-label="Your Message"
          placeholder="Your Message..."
          value={form.message}
          onChange={handleChange}
          rows="5"
          required
        />
        <motion.button
          type="submit"
          className="contact-btn"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          Send Message
        </motion.button>

        {status && (
          <motion.p
            role="status"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="contact-status"
          >
            {status}
          </motion.p>
        )}
      </motion.form>
    </section>
  );
}
