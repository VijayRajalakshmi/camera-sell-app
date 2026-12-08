import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaCheck,
  FaCopy,
  FaGift,
  FaSnowflake,
  FaTimes,
  FaWhatsapp,
} from "react-icons/fa";
import { BUSINESS_INFO } from "../../data/catalog";
import "./OfferPopup.css";

const PROMO_CODE = "WINTER2K";

export default function OfferPopup() {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem("cdb_offer_dismissed");
    if (dismissed) {
      setMinimized(true);
      return;
    }
    const timer = setTimeout(() => setOpen(true), 2400);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setOpen(false);
    setMinimized(true);
    sessionStorage.setItem("cdb_offer_dismissed", "1");
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(PROMO_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const whatsappOfferUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${BUSINESS_INFO.name}! I'd like to claim the Season's Special +₹2,000 Bonus (${PROMO_CODE}) on selling my camera/gadget.`
  )}`;

  return (
    <>
      {/* Floating reopen pill when minimized */}
      {minimized && !open && (
        <button
          type="button"
          className="cdb-offer-fab"
          onClick={() => setOpen(true)}
          aria-label="View Seasonal Offer"
        >
          <FaGift />
          <span>+₹2,000 Bonus</span>
        </button>
      )}

      {/* Frosted Snow Glass Wishes & Offer Modal */}
      {open && (
        <div
          className="cdb-offer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cdb-offer-title"
          onClick={handleClose}
        >
          <div
            className="cdb-offer-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="cdb-offer-close"
              onClick={handleClose}
              aria-label="Close offer popup"
            >
              <FaTimes />
            </button>

            <div className="cdb-offer-badge">
              <FaSnowflake /> Season&apos;s Greetings &amp; Winter Bonus
            </div>

            <h2 id="cdb-offer-title">
              Warm Wishes from <span>{BUSINESS_INFO.name}</span>!
            </h2>

            <p className="cdb-offer-copy">
              Celebrate the season by upgrading your kit. Sell your DSLR,
              mirrorless camera, lens, or MacBook this week and unlock an{" "}
              <strong>extra +₹2,000 Instant Cash Bonus</strong> on top of your
              valuation.
            </p>

            <div className="cdb-offer-coupon">
              <div>
                <span>Bonus Promo Code</span>
                <strong>{PROMO_CODE}</strong>
              </div>
              <button
                type="button"
                className="cdb-copy-btn"
                onClick={handleCopy}
              >
                {copied ? <FaCheck /> : <FaCopy />}
                <span>{copied ? "Copied!" : "Copy Code"}</span>
              </button>
            </div>

            <ul className="cdb-offer-perks">
              <li>✓ Extra ₹2,000 on orders above ₹25,000</li>
              <li>✓ Free 60-minute doorstep pickup across Chennai</li>
              <li>✓ Instant UPI / IMPS / Cash payout on the spot</li>
            </ul>

            <div className="cdb-offer-actions">
              <Link
                to="/sell"
                className="btn-amber cdb-offer-primary"
                onClick={handleClose}
              >
                Claim Bonus &amp; Get Quote <FaArrowRight />
              </Link>
              <a
                href={whatsappOfferUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-whatsapp cdb-offer-wa"
                onClick={handleClose}
              >
                <FaWhatsapp /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
