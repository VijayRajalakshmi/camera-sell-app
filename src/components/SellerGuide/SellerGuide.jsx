import React from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaBatteryFull,
  FaCameraRetro,
  FaCheckCircle,
  FaEye,
  FaFileInvoice,
  FaMapMarkerAlt,
  FaShieldAlt,
} from "react-icons/fa";
import "./SellerGuide.css";

const VALUATION_FACTORS = [
  {
    icon: <FaCameraRetro />,
    title: "Shutter Count & Sensor Health",
    desc: "We read your camera's exact shutter actuations and run a dust/hot-pixel sensor test right in front of you.",
  },
  {
    icon: <FaEye />,
    title: "Optics & Autofocus Precision",
    desc: "Clean glass free from fungus, haze, or decentering unlocks top market resale pricing on lenses & bodies.",
  },
  {
    icon: <FaFileInvoice />,
    title: "Original Box, Bill & Warranty",
    desc: "Having the purchase invoice, original box, and active brand warranty boosts your payout by up to +15%.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Live Resale Demand Pricing",
    desc: "Prices track real Chennai photographer & studio demand — zero arbitrary lowballing at the doorstep.",
  },
];

const CHECKLIST = [
  "Charge your battery to at least 40% so our technician can complete the 10-minute inspection quickly.",
  "Remove your SD / CFexpress memory cards and personal camera straps before pickup.",
  "Keep the original charger, battery, lens caps, box, and purchase bill handy for bonus payout.",
  "Carry any valid Govt. ID (Aadhaar / Driving License) for our instant digital purchase receipt.",
];

const GRADE_TIERS = [
  {
    grade: "Grade A · Like New",
    payout: "Up to 100% Quote",
    desc: "Flawless body, zero scratches, clean sensor/optics, low shutter count, box & bill.",
    tone: "emerald",
  },
  {
    grade: "Grade B · Good Condition",
    payout: "~85% Quote",
    desc: "Light normal usage marks, 100% functional AF & buttons, original charger & battery.",
    tone: "sky",
  },
  {
    grade: "Grade C · Well Used",
    payout: "~68% Quote",
    desc: "Visible cosmetic wear or higher shutter count, still powers on and shoots reliably.",
    tone: "amber",
  },
];

const CHENNAI_AREAS = [
  "Anna Nagar",
  "T. Nagar",
  "Adyar",
  "Velachery",
  "OMR / Sholinganallur",
  "Porur",
  "Nungambakkam",
  "Mylapore",
  "Guindy",
  "Tambaram",
  "ECR",
  "Vadapalani",
];

export default function SellerGuide() {
  return (
    <section className="cdb-guide-sec container">
      <div className="cdb-guide-head">
        <div>
          <span className="eyebrow">Transparent Pricing Guide</span>
          <h2>How We Value Your Camera &amp; Maximize Your Payout</h2>
          <p>
            No hidden deductions or last-minute surprises. Here is exactly what
            our certified technicians check during your 15-minute doorstep visit.
          </p>
        </div>
        <Link to="/sell" className="btn-amber">
          Start Free Valuation <FaArrowRight />
        </Link>
      </div>

      {/* 4 Valuation Factor Cards */}
      <div className="cdb-guide-grid">
        {VALUATION_FACTORS.map((f) => (
          <div key={f.title} className="cdb-guide-card">
            <div className="cdb-guide-icon">{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>

      {/* Transparent Grade A / B / C Strip */}
      <div className="cdb-grade-strip">
        {GRADE_TIERS.map((g) => (
          <div key={g.grade} className={`cdb-grade-card tone-${g.tone}`}>
            <div className="cdb-grade-top">
              <strong>{g.grade}</strong>
              <span>{g.payout}</span>
            </div>
            <p>{g.desc}</p>
          </div>
        ))}
      </div>

      {/* 2-Column Info Bento: Pre-Sale Checklist + Chennai Coverage */}
      <div className="cdb-guide-bento">
        <div className="cdb-guide-box">
          <div className="cdb-guide-box-head">
            <FaBatteryFull className="cdb-guide-box-ico" />
            <div>
              <h3>5-Minute Pre-Sale Checklist</h3>
              <span>Get the highest possible cash offer on the first visit</span>
            </div>
          </div>
          <ul className="cdb-checklist">
            {CHECKLIST.map((item) => (
              <li key={item}>
                <FaCheckCircle />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="cdb-guide-box">
          <div className="cdb-guide-box-head">
            <FaMapMarkerAlt className="cdb-guide-box-ico" />
            <div>
              <h3>Free 60-Min Doorstep Pickup Zones</h3>
              <span>Verified technicians available 7 days a week (9 AM – 9 PM)</span>
            </div>
          </div>
          <div className="cdb-area-pills">
            {CHENNAI_AREAS.map((area) => (
              <span key={area} className="cdb-area-pill">
                {area}
              </span>
            ))}
          </div>
          <p className="cdb-area-note">
            Outside these zones? We also cover Chengalpattu, Sriperumbudur &amp;
            nearby Tamil Nadu cities via scheduled technician pickup.
          </p>
        </div>
      </div>
    </section>
  );
}
