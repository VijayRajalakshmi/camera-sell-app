import React from "react";
import { FaMobileAlt, FaMoneyBillWave, FaTag, FaTruck } from "react-icons/fa";
import "./HowItWorks.css";

const steps = [
  {
    step: "01",
    title: "Select Device & Condition",
    desc: "Pick your camera, lens, laptop, or phone and answer quick questions about shutter count & condition.",
    icon: FaMobileAlt,
  },
  {
    step: "02",
    title: "Instant Cash Valuation",
    desc: "See your transparent ₹ INR resale offer instantly with a 48-hour price lock guarantee.",
    icon: FaTag,
  },
  {
    step: "03",
    title: "Free Doorstep Inspection",
    desc: "Our camera & tech specialist visits your home or office in Chennai at your chosen time slot.",
    icon: FaTruck,
  },
  {
    step: "04",
    title: "Instant UPI / Bank Payout",
    desc: "Receive 100% immediate payment via GPay, PhonePe, IMPS, or cash right on the spot.",
    icon: FaMoneyBillWave,
  },
];

export default function HowItWorks() {
  return (
    <section className="cdb-steps-wrap">
      <div className="container">
        <div className="cdb-steps-head">
          <span className="eyebrow">Simple 4-Step Process</span>
          <h2>Sell Your Gear in Minutes, Not Days</h2>
        </div>

        <div className="cdb-steps-grid">
          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.step} className="cdb-step-card">
                <div className="cdb-step-top">
                  <div className="cdb-step-icon">
                    <Icon />
                  </div>
                  <span className="cdb-step-num">{s.step}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
