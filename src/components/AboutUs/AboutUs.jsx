import React from "react";
import { Link } from "react-router-dom";
import {
  FaCameraRetro,
  FaCheckCircle,
  FaLeaf,
  FaRobot,
  FaShieldAlt,
} from "react-icons/fa";
import "./AboutUs.css";

export default function AboutUs() {
  return (
    <section className="cdb-about container fade-up">
      <div className="cdb-about-hero">
        <span className="eyebrow">About Chennai DSLR Buyers</span>
        <h1>Sell Your Gear Securely. Zero Bargaining. Instant Cash.</h1>
        <p>
          We are Chennai&apos;s trusted specialist platform for converting used
          DSLR &amp; Mirrorless cameras, lenses, action cams, laptops, and
          smartphones into instant cash — built on{" "}
          <strong>transparency, camera expertise, and 100% data security</strong>.
        </p>
      </div>

      <div className="cdb-about-grid">
        <div className="cdb-about-card">
          <div className="cdb-about-icon"><FaRobot /></div>
          <h3>Precision AI-Assisted Pricing</h3>
          <p>
            Our valuation model tracks real-time resale demand and depreciation
            curves so you receive an honest, data-backed price — not lowball
            guesswork.
          </p>
        </div>

        <div className="cdb-about-card">
          <div className="cdb-about-icon"><FaCameraRetro /></div>
          <h3>Dedicated Camera &amp; Lens Expertise</h3>
          <p>
            Unlike generic electronics buyers, our technicians inspect{" "}
            <strong>shutter count, sensor cleanliness, and optical clarity</strong>{" "}
            so high-end lenses and bodies receive their true market value.
          </p>
        </div>

        <div className="cdb-about-card">
          <div className="cdb-about-icon"><FaShieldAlt /></div>
          <h3>Certified Data Wiping</h3>
          <p>
            Every laptop and smartphone undergoes a verified factory reset &amp;
            certified data wipe right in front of you at pickup.
          </p>
        </div>
      </div>

      <div className="cdb-metrics-band">
        <div>
          <strong>98%</strong>
          <span>Seller Satisfaction</span>
        </div>
        <div>
          <strong>48 Hrs</strong>
          <span>Quote Lock Window</span>
        </div>
        <div>
          <strong>15 Mins</strong>
          <span>Doorstep Inspection</span>
        </div>
        <div>
          <strong><FaLeaf style={{ color: "#10b981" }} /> Circular</strong>
          <span>Eco-Friendly Reuse</span>
        </div>
      </div>

      <div className="cdb-about-cta">
        <div>
          <h2>Ready to know what your gear is worth?</h2>
          <p>
            <FaCheckCircle style={{ color: "#10b981", marginRight: 6 }} />
            Free doorstep pickup across Chennai with instant UPI / IMPS payout.
          </p>
        </div>
        <Link to="/sell" className="btn-amber">
          Calculate Instant Offer →
        </Link>
      </div>
    </section>
  );
}
