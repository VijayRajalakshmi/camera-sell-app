import React from "react";
import { Link } from "react-router-dom";
import {
  FaEnvelope,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhone,
  FaWhatsapp,
} from "react-icons/fa";
import logo from "../../assets/logo.png";
import { BUSINESS_INFO, CATEGORIES } from "../../data/catalog";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="cdb-footer">
      <div className="container">
        <div className="cdb-footer-grid">
          <div className="cdb-footer-brand">
            <div className="cdb-footer-logo">
              <img src={logo} alt={BUSINESS_INFO.name} />
              <strong>{BUSINESS_INFO.name}</strong>
            </div>
            <p>
              Chennai&apos;s trusted doorstep buyers for DSLR &amp; Mirrorless
              cameras, lenses, action cams, MacBooks, and flagship smartphones.
            </p>
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="btn-whatsapp"
              style={{ marginTop: 14, padding: "10px 18px", fontSize: 12.5 }}
            >
              <FaWhatsapp /> Instant WhatsApp Quote
            </a>
          </div>

          <div className="cdb-footer-col">
            <h4>Sell Categories</h4>
            <ul>
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <Link to={`/sell/${c.id}`}>Sell {c.shortName}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="cdb-footer-col">
            <h4>Company</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/sell">Instant Valuation</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="cdb-footer-col">
            <h4>Chennai Desk</h4>
            <div className="cdb-footer-contact">
              <span><FaMapMarkerAlt /> {BUSINESS_INFO.address}</span>
              <a href={`tel:${BUSINESS_INFO.whatsappNumber}`}>
                <FaPhone /> {BUSINESS_INFO.phoneDisplay}
              </a>
              <a href={`mailto:${BUSINESS_INFO.email}`}>
                <FaEnvelope /> {BUSINESS_INFO.email}
              </a>
              <a
                href={`https://instagram.com`}
                target="_blank"
                rel="noreferrer"
              >
                <FaInstagram /> @chennaidslrbuyers
              </a>
            </div>
          </div>
        </div>

        <div className="cdb-footer-bottom">
          <span>© 2026 {BUSINESS_INFO.name} ({BUSINESS_INFO.domain}). All rights reserved.</span>
          <span>Free Doorstep Pickup · Instant UPI &amp; IMPS Payout</span>
        </div>
      </div>
    </footer>
  );
}
