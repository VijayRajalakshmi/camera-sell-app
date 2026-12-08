import React from "react";
import { FaQuoteRight, FaStar } from "react-icons/fa";
import { TESTIMONIALS } from "../../data/catalog";
import "./Testimonials.css";

export default function Testimonials() {
  return (
    <section className="cdb-testi-sec">
      <div className="container">
        <div className="cdb-testi-head">
          <span className="eyebrow">Verified Chennai Sellers</span>
          <h2>Loved by Photographers &amp; Creators</h2>
        </div>

        <div className="cdb-testi-grid">
          {TESTIMONIALS.map((t) => (
            <article key={t.name} className="cdb-testi-card">
              <div className="cdb-testi-top">
                <div className="cdb-stars">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
                <FaQuoteRight className="cdb-quote-icon" />
              </div>

              <p className="cdb-testi-quote">&ldquo;{t.quote}&rdquo;</p>

              <div className="cdb-testi-foot">
                <strong>{t.name}</strong>
                <span>{t.device} · {t.area}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
