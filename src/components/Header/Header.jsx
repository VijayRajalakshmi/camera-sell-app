import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaArrowRight,
  FaBars,
  FaChevronDown,
  FaMoon,
  FaPhoneAlt,
  FaSun,
  FaTimes,
  FaWhatsapp,
} from "react-icons/fa";
import logo from "../../assets/logo.png";
import { BUSINESS_INFO, CATEGORIES } from "../../data/catalog";
import "./Header.css";

export default function Header() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState("light");
  const dropdownTimerRef = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem("cdb_snow_theme");
    const initial = saved === "dark" ? "dark" : "light";
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setDropdownOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("cdb_snow_theme", next);
  };

  const openDropdown = () => {
    if (dropdownTimerRef.current) clearTimeout(dropdownTimerRef.current);
    setDropdownOpen(true);
  };

  const closeDropdownDelayed = () => {
    dropdownTimerRef.current = setTimeout(() => setDropdownOpen(false), 140);
  };

  const closeAll = () => {
    setMenuOpen(false);
    setDropdownOpen(false);
  };

  const isSellActive = location.pathname.startsWith("/sell");

  return (
    <header className={`cdb-header-wrap ${scrolled ? "is-scrolled" : ""}`}>
      <div className="cdb-header-bar">
        {/* Brand Lockup */}
        <Link to="/" className="cdb-brand" onClick={closeAll}>
          <div className="cdb-logo-frame">
            <img src={logo} alt={BUSINESS_INFO.name} className="cdb-logo-img" />
          </div>
          <div className="cdb-brand-text">
            <strong>{BUSINESS_INFO.name}</strong>
            <span>
              <i className="cdb-live-dot" aria-hidden="true" />
              Chennai · Instant Cash
            </span>
          </div>
        </Link>

        {/* Center Frosted Nav Capsule */}
        <nav className="cdb-nav-capsule" aria-label="Primary Navigation">
          <Link
            to="/"
            className={`cdb-nav-link ${location.pathname === "/" ? "active" : ""}`}
          >
            Home
          </Link>

          <div
            className={`cdb-dropdown-wrap ${dropdownOpen ? "is-open" : ""}`}
            onMouseEnter={openDropdown}
            onMouseLeave={closeDropdownDelayed}
          >
            <Link
              to="/sell"
              className={`cdb-nav-link ${isSellActive ? "active" : ""}`}
              aria-expanded={dropdownOpen}
            >
              Sell Gear <FaChevronDown className="cdb-chevron" />
            </Link>

            {dropdownOpen && (
              <div
                className="cdb-mega-menu"
                onMouseEnter={openDropdown}
                onMouseLeave={closeDropdownDelayed}
              >
                <div className="cdb-mega-inner">
                  <div className="cdb-mega-head">
                    <span>Choose your device category</span>
                    <Link to="/sell" onClick={closeAll}>
                      View all <FaArrowRight />
                    </Link>
                  </div>

                  <div className="cdb-mega-grid">
                    {CATEGORIES.map((c) => (
                      <Link
                        key={c.id}
                        to={`/sell/${c.id}`}
                        className="cdb-mega-item"
                        onClick={closeAll}
                      >
                        <div className="cdb-mega-thumb">
                          <img src={c.img} alt={c.shortName} />
                        </div>
                        <div className="cdb-mega-meta">
                          <strong>{c.name}</strong>
                          <span>{c.tagline}</span>
                        </div>
                      </Link>
                    ))}
                  </div>

                  <div className="cdb-mega-foot">
                    <span>Same-day doorstep pickup &amp; instant UPI / Cash across Chennai</span>
                    <Link to="/sell" className="cdb-mega-cta" onClick={closeAll}>
                      60s Valuation <FaArrowRight />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            to="/about"
            className={`cdb-nav-link ${location.pathname === "/about" ? "active" : ""}`}
          >
            About
          </Link>
          <Link
            to="/faq"
            className={`cdb-nav-link ${location.pathname === "/faq" ? "active" : ""}`}
          >
            FAQ
          </Link>
          <Link
            to="/contact"
            className={`cdb-nav-link ${location.pathname === "/contact" ? "active" : ""}`}
          >
            Contact
          </Link>
        </nav>

        {/* Right Action Cluster */}
        <div className="cdb-actions">
          <button
            type="button"
            onClick={toggleTheme}
            className="cdb-theme-btn"
            aria-label="Toggle Snow Glass or Midnight Ice Mode"
            title={
              theme === "dark"
                ? "Switch to Snow Glass (Light)"
                : "Switch to Midnight Ice (Dark)"
            }
          >
            {theme === "dark" ? <FaSun /> : <FaMoon />}
          </button>

          <a
            href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="cdb-wa-pill"
            aria-label="Chat on WhatsApp"
          >
            <FaWhatsapp />
            <span>WhatsApp</span>
          </a>

          <Link to="/sell" className="btn-amber cdb-quote-btn">
            <span>Instant Quote</span>
            <FaArrowRight className="cdb-btn-arrow" />
          </Link>

          <button
            type="button"
            className={`cdb-menu-toggle ${menuOpen ? "is-open" : ""}`}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle Navigation Menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Frosted Mobile Drawer */}
      {menuOpen && (
        <div className="cdb-mobile-drawer">
          <div className="cdb-mobile-links">
            <Link
              to="/"
              className={location.pathname === "/" ? "active" : ""}
              onClick={closeAll}
            >
              Home
            </Link>
            <Link
              to="/sell"
              className={isSellActive ? "active" : ""}
              onClick={closeAll}
            >
              Instant Cash Valuation
            </Link>
            <Link
              to="/about"
              className={location.pathname === "/about" ? "active" : ""}
              onClick={closeAll}
            >
              About Us
            </Link>
            <Link
              to="/faq"
              className={location.pathname === "/faq" ? "active" : ""}
              onClick={closeAll}
            >
              FAQ
            </Link>
            <Link
              to="/contact"
              className={location.pathname === "/contact" ? "active" : ""}
              onClick={closeAll}
            >
              Contact
            </Link>
          </div>

          <div className="cdb-mobile-section-label">Sell by Category</div>
          <div className="cdb-mobile-cat-grid">
            {CATEGORIES.map((c) => (
              <Link
                key={c.id}
                to={`/sell/${c.id}`}
                className="cdb-mobile-cat-card"
                onClick={closeAll}
              >
                <img src={c.img} alt={c.shortName} />
                <span>{c.shortName}</span>
              </Link>
            ))}
          </div>

          <div className="cdb-mobile-ctas">
            <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="cdb-mobile-call">
              <FaPhoneAlt /> Call
            </a>
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="cdb-mobile-wa"
            >
              <FaWhatsapp /> WhatsApp
            </a>
            <Link to="/sell" className="btn-amber cdb-mobile-quote" onClick={closeAll}>
              Instant Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
