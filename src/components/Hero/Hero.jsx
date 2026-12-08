import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaArrowRight,
  FaBolt,
  FaCheckCircle,
  FaSearch,
  FaShieldAlt,
  FaTruck,
} from "react-icons/fa";
import { ALL_MODELS } from "../../data/catalog";
import "./Hero.css";

export default function Hero() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const suggestions = query.trim()
    ? ALL_MODELS.filter((m) =>
        m.model.toLowerCase().includes(query.trim().toLowerCase())
      ).slice(0, 4)
    : [];

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) {
      navigate("/sell");
      return;
    }
    const exact = ALL_MODELS.find((m) =>
      m.model.toLowerCase().includes(query.trim().toLowerCase())
    );
    if (exact) {
      navigate(`/sell/${exact.categoryId}?q=${encodeURIComponent(exact.model)}`);
    } else {
      navigate(`/sell?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <section className="cdb-hero">
      <div className="container cdb-hero-grid">
        {/* Left: High-Conversion Copy + Search Valuation Bar */}
        <div className="cdb-hero-copy fade-up">
          <div className="cdb-live-pill">
            <span className="cdb-pulse" />
            <span>#1 Used Camera &amp; Gadget Buyers in Chennai</span>
          </div>

          <h1>
            Sell Your Used <span className="gradient-amber">DSLR, Lenses</span>{" "}
            &amp; Gadgets for Instant Cash.
          </h1>

          <p className="cdb-hero-sub">
            Get transparent AI-assisted valuations for Canon, Sony, Nikon,
            Sigma, MacBooks &amp; iPhones. Free doorstep inspection across
            Chennai with instant UPI / IMPS payout.
          </p>

          <form onSubmit={handleSearch} className="cdb-search-bar">
            <FaSearch className="cdb-search-icon" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search model (e.g., Sony A7 III, Canon 80D, MacBook M2)"
              aria-label="Search device model"
            />
            <button type="submit" className="btn-amber">
              Get Cash Offer <FaArrowRight />
            </button>
          </form>

          {suggestions.length > 0 && (
            <div className="cdb-suggestions">
              {suggestions.map((item) => (
                <button
                  key={item.model}
                  type="button"
                  onClick={() =>
                    navigate(
                      `/sell/${item.categoryId}?q=${encodeURIComponent(
                        item.model
                      )}`
                    )
                  }
                >
                  <span>{item.model}</span>
                  <strong>Up to ₹{item.basePrice.toLocaleString("en-IN")}</strong>
                </button>
              ))}
            </div>
          )}

          <div className="cdb-trust-row">
            <span><FaBolt /> Instant IMPS / GPay</span>
            <span><FaTruck /> Free Chennai Pickup</span>
            <span><FaShieldAlt /> Certified Data Wipe</span>
          </div>
        </div>

        {/* Right: Modern Floating Pro-Gear Bento Showcase */}
        <div className="cdb-hero-visual fade-up">
          <div className="cdb-gear-card">
            <div className="cdb-gear-top">
              <span className="cdb-chip-emerald">
                <FaCheckCircle /> 48-Hr Price Lock
              </span>
              <span className="cdb-chip-muted">98% Seller Rating</span>
            </div>

            <div className="cdb-gear-stage">
              <img src="dslr.png" alt="DSLR Camera" className="cdb-gear-main" />
              <img src="lens.png" alt="Camera Lens" className="cdb-gear-float f1" />
              <img src="laptop.png" alt="Laptop" className="cdb-gear-float f2" />
            </div>

            <div className="cdb-gear-metrics">
              <div>
                <strong>15 Mins</strong>
                <span>Doorstep Check</span>
              </div>
              <div>
                <strong>₹0 Fee</strong>
                <span>Free Pickup</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>Instant Payout</span>
              </div>
            </div>

            <Link to="/sell/dslr" className="cdb-gear-cta">
              Calculate Your Camera Value →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
