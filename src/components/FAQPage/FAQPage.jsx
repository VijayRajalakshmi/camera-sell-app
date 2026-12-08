import React, { useState } from "react";
import { FaChevronDown, FaSearch } from "react-icons/fa";
import "./FAQPage.css";

const FAQ_DATA = [
  {
    id: 1,
    category: "Selling Process & Instant Payment",
    questions: [
      {
        q: "How fast will I receive payment?",
        a: "Payment is instant right after our technician verifies the device at your doorstep. Choose IMPS/NEFT Bank Transfer, UPI (GPay / PhonePe), or cash.",
      },
      {
        q: "Do I need to pay anything for doorstep pickup?",
        a: "No. Doorstep inspection and pickup across Chennai are 100% free with zero hidden deductions.",
      },
      {
        q: "What documents are required to sell my gadget?",
        a: "Just a valid Government ID (Aadhaar, Driving License, or Passport) and a quick digital indemnity confirmation verifying ownership.",
      },
    ],
  },
  {
    id: 2,
    category: "Cameras, Lenses & Shutter Count",
    questions: [
      {
        q: "How is a DSLR or Mirrorless camera valued?",
        a: "Cameras are primarily valued by shutter count (lower clicks earn higher payouts), sensor cleanliness, physical body condition, and autofocus performance.",
      },
      {
        q: "What factors affect the price of a camera lens?",
        a: "We inspect front and rear glass elements for scratches, dust, haze, or fungus, plus smooth zoom/focus rings and accurate autofocus.",
      },
      {
        q: "Do I need the original box and invoice?",
        a: "Not mandatory — you can still sell without them. Having the original box, purchase invoice, or active warranty adds an extra bonus to your offer.",
      },
    ],
  },
  {
    id: 3,
    category: "Laptops & Smartphones (Data Security)",
    questions: [
      {
        q: "How is my personal data protected?",
        a: "Please sign out of iCloud / Google / Find My Device before pickup. Our technician performs a complete factory reset and certified data wipe in front of you.",
      },
      {
        q: "Can I sell a phone or laptop with an iCloud or BIOS lock?",
        a: "No — we only purchase fully unlocked devices that belong legally to the seller and have all activation/BIOS locks removed.",
      },
    ],
  },
];

export default function FAQPage() {
  const [openId, setOpenId] = useState("1-0");
  const [search, setSearch] = useState("");

  const qLower = search.trim().toLowerCase();

  return (
    <section className="cdb-faq container fade-up">
      <div className="cdb-faq-head">
        <span className="eyebrow">Transparent Answers</span>
        <h1>Frequently Asked Questions</h1>
        <p>Everything you need to know about instant quotes, shutter count, data wiping, and doorstep pickup.</p>

        <div className="cdb-faq-search">
          <FaSearch />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search a question (e.g., shutter, payment, box, data)..."
          />
        </div>
      </div>

      <div className="cdb-faq-groups">
        {FAQ_DATA.map((group) => {
          const matches = group.questions.filter(
            (item) =>
              !qLower ||
              item.q.toLowerCase().includes(qLower) ||
              item.a.toLowerCase().includes(qLower)
          );
          if (matches.length === 0) return null;

          return (
            <div key={group.id} className="cdb-faq-group">
              <h2>{group.category}</h2>
              <div className="cdb-faq-list">
                {matches.map((item, idx) => {
                  const id = `${group.id}-${idx}`;
                  const isOpen = openId === id;
                  return (
                    <div key={id} className={`cdb-faq-item ${isOpen ? "open" : ""}`}>
                      <button
                        type="button"
                        onClick={() => setOpenId(isOpen ? null : id)}
                        className="cdb-faq-q"
                      >
                        <span>{item.q}</span>
                        <FaChevronDown className="cdb-faq-arrow" />
                      </button>
                      {isOpen && <div className="cdb-faq-a">{item.a}</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
