import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { CATEGORIES } from "../../data/catalog";
import "./Category.css";

export default function Category() {
  return (
    <section className="cdb-section container">
      <div className="cdb-sec-head">
        <div>
          <span className="eyebrow">What We Buy</span>
          <h2>Select a Device You Wish to Sell</h2>
        </div>
        <Link to="/sell" className="btn-ghost">
          Open Full Calculator <FaArrowRight />
        </Link>
      </div>

      <div className="cdb-cat-grid">
        {CATEGORIES.map((c) => (
          <Link key={c.id} to={`/sell/${c.id}`} className="cdb-cat-card">
            <div className="cdb-cat-img-wrap">
              <img src={c.img} alt={c.name} loading="lazy" />
            </div>
            <h3>{c.name}</h3>
            <p>{c.tagline}</p>
            <span className="cdb-cat-link">Get Instant Quote →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
