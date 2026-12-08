import React, { useState } from "react";
import {
  FaCheckCircle,
  FaClock,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhone,
  FaWhatsapp,
} from "react-icons/fa";
import { BUSINESS_INFO } from "../../data/catalog";
import "./ContactForm.css";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    device: "",
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  const whatsappHref = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${BUSINESS_INFO.name}! Callback request from ${formData.name || "Seller"} (${
      formData.phone || "No phone"
    }). Device: ${formData.device || "Camera / Gadget"}`
  )}`;

  return (
    <section className="cdb-contact container fade-up">
      <div className="cdb-contact-grid">
        {/* Left Info Pane */}
        <div className="cdb-contact-info">
          <span className="eyebrow">Direct Chennai Support</span>
          <h1>Get in Touch for High-Value Quotes</h1>
          <p>
            Selling a full studio kit, cinema camera, or multiple laptops? Reach
            our valuation team directly for priority doorstep inspection.
          </p>

          <div className="cdb-contact-cards">
            <div>
              <FaMapMarkerAlt />
              <span>{BUSINESS_INFO.address}</span>
            </div>
            <div>
              <FaPhone />
              <a href={`tel:${BUSINESS_INFO.whatsappNumber}`}>
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
            <div>
              <FaEnvelope />
              <a href={`mailto:${BUSINESS_INFO.email}`}>{BUSINESS_INFO.email}</a>
            </div>
            <div>
              <FaClock />
              <span>{BUSINESS_INFO.hours}</span>
            </div>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="btn-whatsapp"
            style={{ marginTop: 22 }}
          >
            <FaWhatsapp /> Chat Instantly on WhatsApp
          </a>
        </div>

        {/* Right Form Pane */}
        <div className="cdb-contact-form-card">
          {sent ? (
            <div className="cdb-contact-sent">
              <FaCheckCircle />
              <h2>Callback Requested!</h2>
              <p>
                Thank you, <strong>{formData.name}</strong>. Our Chennai
                valuation specialist will call you shortly.
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn-whatsapp"
                style={{ marginTop: 14 }}
              >
                <FaWhatsapp /> Send Details on WhatsApp
              </a>
              <button
                type="button"
                className="btn-ghost"
                style={{ marginTop: 10 }}
                onClick={() => {
                  setSent(false);
                  setFormData({ name: "", phone: "", email: "", device: "" });
                }}
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="cdb-form">
              <h2>Request a Free Callback</h2>
              <label>
                Full Name
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                />
              </label>
              <label>
                Phone / WhatsApp Number
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98XXX XXXXX"
                  required
                />
              </label>
              <label>
                Email Address
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                />
              </label>
              <label>
                Device / Camera Model (Optional)
                <input
                  type="text"
                  name="device"
                  value={formData.device}
                  onChange={handleChange}
                  placeholder="e.g. Canon R6 + 24-70mm lens"
                />
              </label>
              <button type="submit" className="btn-amber" style={{ width: "100%" }}>
                Request Callback →
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
