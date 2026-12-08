import React from "react";
import "./Brands.css";

import sigmaLogo from "../../assets/brands/Sigma.webp";
import nikonLogo from "../../assets/brands/Nikon.webp";
import tamronLogo from "../../assets/brands/Tamron.webp";
import panasonicLogo from "../../assets/brands/Panasonic.webp";
import canonLogo from "../../assets/brands/Canon.webp";

const BRANDS = [
  { name: "Canon", logo: canonLogo },
  { name: "Nikon", logo: nikonLogo },
  { name: "Sigma", logo: sigmaLogo },
  { name: "Tamron", logo: tamronLogo },
  { name: "Panasonic", logo: panasonicLogo },
];

export default function Brands() {
  return (
    <section className="cdb-brands-sec" aria-label="Trusted Brands We Buy">
      <div className="container cdb-brands-head">
        <span className="eyebrow">Top Brands We Buy</span>
        <h2>Trusted Camera &amp; Tech Brands</h2>
      </div>

      <div className="cdb-marquee-shell">
        <div className="cdb-marquee-track">
          {[...BRANDS, ...BRANDS, ...BRANDS].map((b, idx) => (
            <div key={`${b.name}-${idx}`} className="cdb-brand-pill">
              <img src={b.logo} alt={`${b.name} Logo`} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
