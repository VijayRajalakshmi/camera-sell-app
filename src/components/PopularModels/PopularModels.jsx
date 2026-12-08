import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaBolt, FaSearch } from "react-icons/fa";
import { ALL_MODELS, CATEGORIES } from "../../data/catalog";
import { BRAND_LOGOS } from "../../data/sellFlowData";
import "./PopularModels.css";

export default function PopularModels() {
  const [activeTab, setActiveTab] = useState("featured");
  const [filterText, setFilterText] = useState("");

  const visibleModels = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    let list = ALL_MODELS;

    if (q) {
      return list.filter(
        (m) =>
          m.model.toLowerCase().includes(q) ||
          m.brand.toLowerCase().includes(q) ||
          m.categoryName.toLowerCase().includes(q) ||
          (m.specs && m.specs.toLowerCase().includes(q))
      );
    }

    if (activeTab === "featured") {
      return list.filter((m) => m.featured).slice(0, 8);
    }

    return list.filter((m) => m.categoryId === activeTab);
  }, [activeTab, filterText]);

  return (
    <section className="cdb-models-sec container">
      <div className="cdb-models-head">
        <div>
          <span className="eyebrow">Instant Payout Catalog</span>
          <h2>Popular Models We Buy Every Day</h2>
          <p className="cdb-models-sub">
            Pick your exact camera, lens, laptop, or phone model to see an
            instant cash valuation with free doorstep pickup in Chennai.
          </p>
        </div>

        <div className="cdb-models-search">
          <FaSearch className="cdb-models-search-ico" />
          <input
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Filter model or brand (Sony, Canon, MacBook...)"
            aria-label="Filter models"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="cdb-model-tabs" role="tablist" aria-label="Model categories">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "featured" && !filterText}
          className={`cdb-model-tab ${
            activeTab === "featured" && !filterText ? "active" : ""
          }`}
          onClick={() => {
            setActiveTab("featured");
            setFilterText("");
          }}
        >
          <FaBolt /> Top Trending
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={activeTab === cat.id && !filterText}
            className={`cdb-model-tab ${
              activeTab === cat.id && !filterText ? "active" : ""
            }`}
            onClick={() => {
              setActiveTab(cat.id);
              setFilterText("");
            }}
          >
            <img src={cat.img} alt="" aria-hidden="true" />
            <span>{cat.shortName}</span>
          </button>
        ))}
      </div>

      {/* Frosted Model Cards Grid */}
      {visibleModels.length === 0 ? (
        <div className="cdb-models-empty">
          <p>
            Don&apos;t see <strong>&ldquo;{filterText}&rdquo;</strong> in our quick list?
            We still buy almost every camera &amp; gadget model!
          </p>
          <Link
            to={`/sell?q=${encodeURIComponent(filterText.trim())}`}
            className="btn-amber"
          >
            Get Custom Quote for &ldquo;{filterText.trim()}&rdquo; <FaArrowRight />
          </Link>
        </div>
      ) : (
        <div className="cdb-models-grid">
          {visibleModels.map((item) => (
            <Link
              key={`${item.categoryId}-${item.model}`}
              to={`/sell/${item.categoryId}?q=${encodeURIComponent(item.model)}`}
              className="cdb-model-card"
            >
              <div className="cdb-model-top">
                <span className="cdb-brand-chip">
                  {BRAND_LOGOS[item.brand] && (
                    <img
                      src={BRAND_LOGOS[item.brand]}
                      alt=""
                      aria-hidden="true"
                      className="cdb-brand-mini-logo"
                    />
                  )}
                  {item.brand}
                </span>
                {item.badge && (
                  <span className="cdb-demand-chip">{item.badge}</span>
                )}
              </div>

              <div className="cdb-model-stage">
                <img src={item.img} alt={item.model} loading="lazy" />
              </div>

              <div className="cdb-model-body">
                <h3>{item.model}</h3>
                {item.specs && <p className="cdb-model-specs">{item.specs}</p>}
              </div>

              <div className="cdb-model-foot">
                <div className="cdb-model-price">
                  <span>Up to</span>
                  <strong>₹{item.basePrice.toLocaleString("en-IN")}</strong>
                </div>
                <span className="cdb-model-go">
                  Sell Now <FaArrowRight />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
