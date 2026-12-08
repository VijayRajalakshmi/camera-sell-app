import React, { useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCamera,
  FaCheck,
  FaCheckCircle,
  FaCopy,
  FaLock,
  FaSearch,
  FaShieldAlt,
  FaTruck,
  FaWhatsapp,
} from "react-icons/fa";
import { BUSINESS_INFO } from "../../data/catalog";
import {
  BODY_CONDITIONS,
  BRAND_LOGOS,
  DEVICE_ISSUES,
  DEVICE_STEPS,
  LENS_CONDITIONS,
  MODELS_BY_DEVICE_BRAND,
} from "../../data/sellFlowData";
import "./SellWizard.css";

const STEP_LABELS = [
  { key: "device", label: "Device" },
  { key: "brand", label: "Brand" },
  { key: "model", label: "Model" },
  { key: "condition", label: "Condition" },
  { key: "lens", label: "Lens" },
  { key: "issues", label: "Issues" },
  { key: "lensCondition", label: "Lens Cond." },
  { key: "phone", label: "Contact" },
];

export default function SellWizard() {
  const { categoryId } = useParams();
  const [searchParams] = useSearchParams();

  const [step, setStep] = useState("device");
  const [deviceId, setDeviceId] = useState("");
  const [brand, setBrand] = useState("");
  const [modelObj, setModelObj] = useState(null);
  const [customModel, setCustomModel] = useState("");
  const [modelSearch, setModelSearch] = useState("");
  const [bodyCondId, setBodyCondId] = useState("");
  const [lensObj, setLensObj] = useState(null);
  const [issues, setIssues] = useState([]);
  const [lensCondId, setLensCondId] = useState("");

  // Contact & Automation state
  const [phone, setPhone] = useState("");
  const [sellerName, setSellerName] = useState("");
  const [sellerArea, setSellerArea] = useState("Chennai");
  const [leadRef, setLeadRef] = useState("");
  const [automationStatus, setAutomationStatus] = useState("");
  const [copied, setCopied] = useState(false);

  // Deep-link hydration from Homepage categories, Hero search, or Popular Models
  useEffect(() => {
    const q = (searchParams.get("q") || "").trim();
    const matchedDevice = DEVICE_STEPS.find((d) => d.id === categoryId);

    if (q) {
      // Try to find exact model across all devices & brands
      for (const dev of DEVICE_STEPS) {
        const brandMap = MODELS_BY_DEVICE_BRAND[dev.id] || {};
        for (const [bName, list] of Object.entries(brandMap)) {
          const found = list.find(
            (item) => item.model.toLowerCase() === q.toLowerCase()
          );
          if (found) {
            setDeviceId(dev.id);
            setBrand(bName);
            setModelObj(found);
            setCustomModel("");
            setStep("condition");
            return;
          }
        }
      }
      // Custom search query
      setDeviceId(matchedDevice ? matchedDevice.id : "dslr");
      setBrand(matchedDevice ? matchedDevice.brands[0] : "Canon");
      setModelObj(null);
      setCustomModel(q);
      setStep("condition");
      return;
    }

    if (matchedDevice) {
      setDeviceId(matchedDevice.id);
      setBrand("");
      setModelObj(null);
      setCustomModel("");
      setBodyCondId("");
      setLensObj(null);
      setIssues([]);
      setLensCondId("");
      setStep("brand");
    } else {
      setStep("device");
    }
  }, [categoryId, searchParams]);

  const activeDevice = useMemo(
    () => DEVICE_STEPS.find((d) => d.id === deviceId) || DEVICE_STEPS[0],
    [deviceId]
  );

  const brandModels = useMemo(() => {
    const list = MODELS_BY_DEVICE_BRAND[deviceId]?.[brand] || [];
    if (!modelSearch.trim()) return list;
    const q = modelSearch.trim().toLowerCase();
    return list.filter((m) => m.model.toLowerCase().includes(q));
  }, [deviceId, brand, modelSearch]);

  const availableLenses = useMemo(() => {
    const exact = MODELS_BY_DEVICE_BRAND.lens?.[brand];
    if (exact && exact.length) return exact;
    return MODELS_BY_DEVICE_BRAND.lens?.Canon || [];
  }, [brand]);

  const activeSteps = useMemo(() => {
    return STEP_LABELS.filter((s) => {
      if (s.key === "lens" && !activeDevice.hasLensStep) return false;
      if (s.key === "lensCondition" && (!activeDevice.hasLensStep || !lensObj))
        return false;
      return true;
    });
  }, [activeDevice.hasLensStep, lensObj]);

  const currentStepIdx = activeSteps.findIndex((s) => s.key === step);
  const displayModelName = customModel.trim() || modelObj?.model || "Custom Device";

  const quoteSummary = useMemo(() => {
    const baseBody = customModel.trim() ? 36000 : modelObj?.basePrice || 32000;
    const bodyMult =
      BODY_CONDITIONS.find((c) => c.id === bodyCondId)?.mult ?? 0.85;

    let bodyValue = baseBody * bodyMult;

    let lensValue = 0;
    if (lensObj) {
      const lensMult =
        LENS_CONDITIONS.find((c) => c.id === lensCondId)?.mult ?? 0.82;
      lensValue = lensObj.basePrice * lensMult;
    }

    const totalIssueDeduction = Math.min(
      0.45,
      issues.reduce((sum, id) => {
        const found = DEVICE_ISSUES.find((i) => i.id === id);
        return sum + (found ? found.deduction : 0);
      }, 0)
    );

    const combined = (bodyValue + lensValue) * (1 - totalIssueDeduction);
    const low = Math.max(2000, Math.round((combined * 0.94) / 500) * 500);
    const high = Math.max(low + 1000, Math.round((combined * 1.06) / 500) * 500);

    return { low, high };
  }, [customModel, modelObj, bodyCondId, lensObj, lensCondId, issues]);

  const goBack = () => {
    if (step === "brand") setStep("device");
    else if (step === "model") setStep("brand");
    else if (step === "condition") setStep("model");
    else if (step === "lens") setStep("condition");
    else if (step === "issues")
      setStep(activeDevice.hasLensStep ? "lens" : "condition");
    else if (step === "lensCondition") setStep("issues");
    else if (step === "phone") {
      if (activeDevice.hasLensStep && lensObj) setStep("lensCondition");
      else setStep("issues");
    } else if (step === "quote") setStep("phone");
  };

  const toggleIssue = (id) => {
    setIssues((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const buildStructuredMessage = (refId) => {
    const bodyCondLabel =
      BODY_CONDITIONS.find((c) => c.id === bodyCondId)?.label || "Good";
    const lensCondLabel =
      LENS_CONDITIONS.find((c) => c.id === lensCondId)?.label || "N/A";
    const issueText =
      issues.length > 0
        ? issues
            .map((id) => DEVICE_ISSUES.find((i) => i.id === id)?.label || id)
            .join(", ")
        : "None (Fully Functional)";

    return [
      `Hi ${BUSINESS_INFO.name}! Quote Ref: ${refId}`,
      `Device: ${activeDevice.label}`,
      `Brand: ${brand || "Other"}`,
      `Model: ${displayModelName}`,
      `Condition: ${bodyCondLabel}`,
      lensObj ? `Lens: ${lensObj.model} (${lensCondLabel})` : `Lens: Body Only / None`,
      `Issues: ${issueText}`,
      `Instant Estimate: ₹${quoteSummary.low.toLocaleString("en-IN")} – ₹${quoteSummary.high.toLocaleString("en-IN")}`,
      `Phone: ${phone}`,
      sellerName ? `Name: ${sellerName}` : null,
      sellerArea ? `Location: ${sellerArea}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const handlePhoneContinue = async (e) => {
    e.preventDefault();
    const cleaned = phone.replace(/\D/g, "");
    if (cleaned.length < 10) return;

    const refId = `CDB-${Math.floor(1000 + Math.random() * 9000)}`;
    setLeadRef(refId);

    const payload = {
      leadRef: refId,
      timestamp: new Date().toISOString(),
      device: activeDevice.label,
      brand,
      model: displayModelName,
      bodyCondition: bodyCondId || "good",
      lens: lensObj ? lensObj.model : null,
      lensCondition: lensObj ? lensCondId || "good" : null,
      issues,
      estimateLow: quoteSummary.low,
      estimateHigh: quoteSummary.high,
      phone: cleaned,
      sellerName: sellerName.trim(),
      sellerArea: sellerArea.trim(),
    };

    // Save locally so leads persist across refreshes
    try {
      const existing = JSON.parse(localStorage.getItem("cdb_quote_leads") || "[]");
      localStorage.setItem(
        "cdb_quote_leads",
        JSON.stringify([payload, ...existing].slice(0, 25))
      );
    } catch {
      // Ignore storage quota issues
    }

    // Optional Webhook Automation (Make.com / n8n / Google Sheets / CRM)
    const webhookUrl = import.meta.env.VITE_LEAD_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        setAutomationStatus("Synced automatically with CRM & WhatsApp desk");
      } catch {
        setAutomationStatus("Saved locally · Ready for 1-click WhatsApp dispatch");
      }
    } else {
      setAutomationStatus("Instant Valuation Locked · Ready for WhatsApp dispatch");
    }

    setStep("quote");
  };

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    buildStructuredMessage(leadRef || "CDB-LIVE")
  )}`;

  const handleCopySummary = () => {
    navigator.clipboard?.writeText(buildStructuredMessage(leadRef));
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const resetFlow = () => {
    setDeviceId("");
    setBrand("");
    setModelObj(null);
    setCustomModel("");
    setModelSearch("");
    setBodyCondId("");
    setLensObj(null);
    setIssues([]);
    setLensCondId("");
    setLeadRef("");
    setStep("device");
  };

  return (
    <section className="sf-wrap container fade-up">
      {/* Progress Stepper Bar */}
      {step !== "quote" && (
        <div className="sf-progress-bar" aria-label="Sell progress">
          {activeSteps.map((s, idx) => {
            const isDone = currentStepIdx > idx;
            const isActive = s.key === step;
            return (
              <div
                key={s.key}
                className={`sf-prog-item ${isActive ? "active" : ""} ${
                  isDone ? "done" : ""
                }`}
              >
                <span className="sf-prog-dot">
                  {isDone ? <FaCheck /> : idx + 1}
                </span>
                <span className="sf-prog-label">{s.label}</span>
              </div>
            );
          })}
        </div>
      )}

      {/* Main Frosted Snow Glass Flow Stage */}
      <div className="sf-card">
        {/* STEP 1: SELECT YOUR DEVICE */}
        {step === "device" && (
          <div className="sf-step">
            <div className="sf-head">
              <span className="eyebrow">Step 1 · Device Category</span>
              <h1>Select Your Device</h1>
              <p>Choose the category that best matches your product</p>
            </div>

            <div className="sf-grid-4">
              {DEVICE_STEPS.map((dev) => (
                <button
                  key={dev.id}
                  type="button"
                  className="sf-tile sf-device-tile"
                  onClick={() => {
                    setDeviceId(dev.id);
                    setBrand("");
                    setModelObj(null);
                    setCustomModel("");
                    setLensObj(null);
                    setIssues([]);
                    setStep("brand");
                  }}
                >
                  <div className="sf-circle-halo">
                    <img src={dev.img} alt={dev.title} />
                  </div>
                  <strong>{dev.label}</strong>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: CHOOSE YOUR BRAND */}
        {step === "brand" && (
          <div className="sf-step">
            <div className="sf-head">
              <span className="eyebrow">Step 2 · {activeDevice.label}</span>
              <h1>Choose Your Brand</h1>
              <p>
                Select the manufacturer of your {activeDevice.title.toLowerCase()}.
              </p>
            </div>

            <div className="sf-grid-4">
              {activeDevice.brands.map((bName) => (
                <button
                  key={bName}
                  type="button"
                  className="sf-tile sf-brand-tile"
                  onClick={() => {
                    setBrand(bName);
                    setModelSearch("");
                    setStep("model");
                  }}
                >
                  <div className="sf-circle-halo sf-brand-halo">
                    <img
                      src={BRAND_LOGOS[bName] || activeDevice.img}
                      alt={bName}
                    />
                  </div>
                  <strong>{bName.toUpperCase()}</strong>
                </button>
              ))}
            </div>

            <div className="sf-foot-back">
              <button type="button" className="sf-back-link" onClick={goBack}>
                <FaArrowLeft /> return to device selection
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: SELECT MODEL */}
        {step === "model" && (
          <div className="sf-step">
            <div className="sf-head">
              <span className="eyebrow">Step 3 · {brand}</span>
              <h1>
                Sell Old {brand} {activeDevice.title.replace(" & Mirrorless", " Camera")}
              </h1>
              <p>Select your exact model below or type a custom model name</p>
            </div>

            <div className="sf-search-row">
              <div className="sf-search-box">
                <FaSearch />
                <input
                  type="text"
                  value={modelSearch}
                  onChange={(e) => setModelSearch(e.target.value)}
                  placeholder={`Search ${brand} model (e.g., 5D Mark IV, A7 IV, Z6 II)...`}
                />
              </div>
            </div>

            <div className="sf-grid-4">
              {brandModels.map((item) => (
                <button
                  key={item.model}
                  type="button"
                  className="sf-tile sf-model-tile"
                  onClick={() => {
                    setModelObj(item);
                    setCustomModel("");
                    setStep("condition");
                  }}
                >
                  <div className="sf-model-img-box">
                    <img src={item.img} alt={item.model} loading="lazy" />
                  </div>
                  <strong>{item.model}</strong>
                  <span className="sf-model-up">
                    Up to ₹{item.basePrice.toLocaleString("en-IN")}
                  </span>
                </button>
              ))}
            </div>

            {/* Custom Model Quick Fallback */}
            <form
              className="sf-custom-bar"
              onSubmit={(e) => {
                e.preventDefault();
                if (!customModel.trim()) return;
                setModelObj(null);
                setStep("condition");
              }}
            >
              <input
                type="text"
                value={customModel}
                onChange={(e) => setCustomModel(e.target.value)}
                placeholder={`Don't see your ${brand} model? Type model name here...`}
              />
              <button type="submit" className="btn-amber">
                Continue <FaArrowRight />
              </button>
            </form>

            <div className="sf-foot-back">
              <button type="button" className="sf-back-link" onClick={goBack}>
                <FaArrowLeft /> return to brand selection
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: SELECT CONDITION */}
        {step === "condition" && (
          <div className="sf-step">
            <div className="sf-top-back">
              <button type="button" className="sf-back-link" onClick={goBack}>
                <FaArrowLeft /> return to previous step
              </button>
            </div>

            <div className="sf-head">
              <span className="eyebrow">Step 4 · Condition Check</span>
              <h1>Select Condition</h1>
              <p className="sf-for-line">
                For: <strong>{displayModelName}</strong> ({activeDevice.label})
              </p>
            </div>

            <div className="sf-grid-3">
              {BODY_CONDITIONS.map((cond) => {
                const isSelected = bodyCondId === cond.id;
                return (
                  <button
                    key={cond.id}
                    type="button"
                    className={`sf-cond-card ${isSelected ? "selected" : ""}`}
                    onClick={() => setBodyCondId(cond.id)}
                  >
                    <div className={`sf-cond-icon tier-${cond.id}`}>
                      <FaCamera />
                    </div>
                    <h3>{cond.label}</h3>
                    <ul>
                      {cond.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </button>
                );
              })}
            </div>

            <div className="sf-next-row">
              <button
                type="button"
                className="btn-amber sf-next-btn"
                disabled={!bodyCondId}
                onClick={() =>
                  setStep(activeDevice.hasLensStep ? "lens" : "issues")
                }
              >
                NEXT STEP <FaArrowRight />
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: CHOOSE YOUR [BRAND] LENS (DSLR / VIDEO) */}
        {step === "lens" && (
          <div className="sf-step">
            <div className="sf-top-back">
              <button type="button" className="sf-back-link" onClick={goBack}>
                <FaArrowLeft /> return to previous step
              </button>
              <button
                type="button"
                className="sf-skip-pill"
                onClick={() => {
                  setLensObj(null);
                  setLensCondId("");
                  setStep("issues");
                }}
              >
                Skip — Selling Body Only →
              </button>
            </div>

            <div className="sf-head">
              <span className="eyebrow">Step 5 · Optional Bundled Lens</span>
              <h1>Choose your {brand || "Camera"} Lens</h1>
              <p>
                Selling a lens with your {displayModelName}? Select it below to
                add its payout, or skip if selling body only.
              </p>
            </div>

            <div className="sf-grid-4">
              {availableLenses.map((lItem) => (
                <button
                  key={lItem.model}
                  type="button"
                  className={`sf-tile sf-model-tile ${
                    lensObj?.model === lItem.model ? "selected" : ""
                  }`}
                  onClick={() => {
                    setLensObj(lItem);
                    setStep("issues");
                  }}
                >
                  <div className="sf-model-img-box">
                    <img src={lItem.img} alt={lItem.model} loading="lazy" />
                  </div>
                  <strong>{lItem.model}</strong>
                  <span className="sf-model-up">
                    + Up to ₹{lItem.basePrice.toLocaleString("en-IN")}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 6: SELECT ISSUES (IF ANY) */}
        {step === "issues" && (
          <div className="sf-step">
            <div className="sf-top-back">
              <button type="button" className="sf-back-link" onClick={goBack}>
                <FaArrowLeft /> return to previous step
              </button>
            </div>

            <div className="sf-head">
              <span className="eyebrow">Step 6 · Functional Inspection</span>
              <h1>Select Issues (if any)</h1>
              <p>
                Tap any issue below, or leave unselected if your gear works
                perfectly.
              </p>
            </div>

            <div className="sf-grid-2">
              {DEVICE_ISSUES.map((iss) => {
                const isSelected = issues.includes(iss.id);
                return (
                  <button
                    key={iss.id}
                    type="button"
                    className={`sf-issue-card ${isSelected ? "selected" : ""}`}
                    onClick={() => toggleIssue(iss.id)}
                  >
                    <div className="sf-issue-img">
                      <img src={iss.img} alt={iss.label} />
                    </div>
                    <div>
                      <strong>{iss.label}</strong>
                      <span>{iss.desc}</span>
                    </div>
                    <span className="sf-issue-check">
                      {isSelected ? <FaCheck /> : "+"}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="sf-next-row">
              {issues.length > 0 && (
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => setIssues([])}
                >
                  Clear Issues (No Problems)
                </button>
              )}
              <button
                type="button"
                className="btn-amber sf-next-btn"
                onClick={() =>
                  setStep(
                    activeDevice.hasLensStep && lensObj
                      ? "lensCondition"
                      : "phone"
                  )
                }
              >
                NEXT STEP <FaArrowRight />
              </button>
            </div>
          </div>
        )}

        {/* STEP 7: CHOOSE LENS CONDITION */}
        {step === "lensCondition" && (
          <div className="sf-step">
            <div className="sf-head">
              <span className="eyebrow">Step 7 · Lens Check</span>
              <h1>Choose Lens Condition</h1>
              <p className="sf-for-line">
                For: <strong>{lensObj?.model}</strong>
              </p>
            </div>

            <div className="sf-grid-3">
              {LENS_CONDITIONS.map((lc) => (
                <div
                  key={lc.id}
                  className={`sf-cond-card ${
                    lensCondId === lc.id ? "selected" : ""
                  }`}
                >
                  <div className={`sf-cond-icon tier-${lc.id}`}>
                    <img src="lens.png" alt={lc.label} />
                  </div>
                  <h3>{lc.label}</h3>
                  <ul>
                    {lc.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="btn-amber sf-select-btn"
                    onClick={() => {
                      setLensCondId(lc.id);
                      setStep("phone");
                    }}
                  >
                    Select
                  </button>
                </div>
              ))}
            </div>

            <div className="sf-foot-back" style={{ textAlign: "center" }}>
              <button type="button" className="sf-back-link" onClick={goBack}>
                <FaArrowLeft /> Return to previous step
              </button>
            </div>
          </div>
        )}

        {/* STEP 8: ENTER PHONE NUMBER (LEAD CAPTURE) */}
        {step === "phone" && (
          <div className="sf-step sf-phone-stage">
            <form className="sf-phone-card" onSubmit={handlePhoneContinue}>
              <div className="sf-phone-accent" />
              <span className="eyebrow">Final Step · Unlock Instant Quote</span>
              <h1>Enter Phone Number</h1>
              <p className="sf-phone-sub">
                Get your instant payout estimate for{" "}
                <strong>{displayModelName}</strong>
                {lensObj ? ` + ${lensObj.model}` : ""} with 48-hour price lock.
              </p>

              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter 10-digit Mobile / WhatsApp Number"
                className="sf-phone-input"
              />

              <div className="sf-phone-opt-row">
                <input
                  type="text"
                  value={sellerName}
                  onChange={(e) => setSellerName(e.target.value)}
                  placeholder="Your Name (optional)"
                  className="sf-phone-input"
                />
                <input
                  type="text"
                  value={sellerArea}
                  onChange={(e) => setSellerArea(e.target.value)}
                  placeholder="Chennai Area (e.g. Anna Nagar)"
                  className="sf-phone-input"
                />
              </div>

              <button
                type="submit"
                className="btn-amber sf-continue-btn"
                disabled={phone.replace(/\D/g, "").length < 10}
              >
                <FaCheck /> CONTINUE
              </button>

              <button type="button" className="sf-back-link" onClick={goBack}>
                <FaArrowLeft /> return to previous step
              </button>
              <span className="sf-phone-note">
                We&apos;ll contact you with the best final quote &amp; free doorstep
                pickup.
              </span>
            </form>
          </div>
        )}

        {/* STEP 9: AUTOMATED INSTANT QUOTE & WHATSAPP DISPATCH */}
        {step === "quote" && (
          <div className="sf-step sf-quote-result">
            <div className="sf-quote-badge-row">
              <span className="sf-lock-pill">
                <FaLock /> 48-Hour Price Lock · Ref {leadRef}
              </span>
              <span className="sf-auto-pill">
                <FaCheckCircle /> {automationStatus}
              </span>
            </div>

            <div className="sf-quote-hero">
              <div className="sf-quote-thumb">
                <img
                  src={modelObj?.img || activeDevice.img}
                  alt={displayModelName}
                />
              </div>
              <div>
                <span className="eyebrow">Your Instant Cash Valuation</span>
                <h1>
                  ₹{quoteSummary.low.toLocaleString("en-IN")} – ₹
                  {quoteSummary.high.toLocaleString("en-IN")}
                </h1>
                <p>
                  {displayModelName}
                  {lensObj ? ` + ${lensObj.model}` : ""}
                </p>
              </div>
            </div>

            <div className="sf-quote-meta-grid">
              <div>
                <span>Device &amp; Brand</span>
                <strong>
                  {activeDevice.label} · {brand || "Custom"}
                </strong>
              </div>
              <div>
                <span>Body Condition</span>
                <strong>
                  {BODY_CONDITIONS.find((c) => c.id === bodyCondId)?.label ||
                    "Good"}
                </strong>
              </div>
              <div>
                <span>Bundled Lens</span>
                <strong>
                  {lensObj
                    ? `${lensObj.model} (${
                        LENS_CONDITIONS.find((c) => c.id === lensCondId)?.label ||
                        "Good"
                      })`
                    : "Body Only"}
                </strong>
              </div>
              <div>
                <span>Reported Issues</span>
                <strong>
                  {issues.length > 0
                    ? issues
                        .map(
                          (id) =>
                            DEVICE_ISSUES.find((i) => i.id === id)?.label || id
                        )
                        .join(", ")
                    : "None (Clean Working)"}
                </strong>
              </div>
            </div>

            <div className="sf-quote-perks">
              <span>
                <FaTruck /> Free Chennai Doorstep Pickup
              </span>
              <span>
                <FaShieldAlt /> Instant UPI / IMPS / Cash Payout
              </span>
            </div>

            <div className="sf-quote-actions">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-whatsapp sf-wa-dispatch"
              >
                <FaWhatsapp /> Confirm &amp; Schedule Pickup on WhatsApp
              </a>
              <button
                type="button"
                className="btn-ghost"
                onClick={handleCopySummary}
              >
                <FaCopy /> {copied ? "Summary Copied!" : "Copy Quote Summary"}
              </button>
              <button type="button" className="btn-ghost" onClick={resetFlow}>
                Value Another Device
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
