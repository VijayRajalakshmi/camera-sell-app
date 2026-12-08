import React, { useEffect } from "react";
import { HashRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Hero from "./components/Hero/Hero";
import Category from "./components/Category/Category";
import PopularModels from "./components/PopularModels/PopularModels";
import HowItWorks from "./components/HowItWorks/HowItWorks";
import Brands from "./components/Brands/Brands";
import Testimonials from "./components/Testimonials/Testimonials";
import SellerGuide from "./components/SellerGuide/SellerGuide";
import OfferPopup from "./components/OfferPopup/OfferPopup";
import SellWizard from "./components/SellWizard/SellWizard";
import ContactForm from "./components/contactform/ContactForm";
import FAQPage from "./components/FAQPage/FAQPage";
import AboutUs from "./components/AboutUs/AboutUs";
import "./App.css";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function HomePageContent() {
  return (
    <>
      <Hero />
      <Category />
      <PopularModels />
      <HowItWorks />
      <SellerGuide />
      <Brands />
      <Testimonials />
    </>
  );
}

const SNOW_FLAKES = [
  { left: "6%", size: 6, dur: "12s", delay: "0s" },
  { left: "16%", size: 9, dur: "16s", delay: "2s" },
  { left: "28%", size: 5, dur: "11s", delay: "4s" },
  { left: "41%", size: 8, dur: "15s", delay: "1s" },
  { left: "54%", size: 6, dur: "13s", delay: "5s" },
  { left: "67%", size: 10, dur: "17s", delay: "3s" },
  { left: "79%", size: 6, dur: "12s", delay: "0.8s" },
  { left: "91%", size: 8, dur: "14s", delay: "3.2s" },
];

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="snow-layer" aria-hidden="true">
        {SNOW_FLAKES.map((f, i) => (
          <span
            key={i}
            className="snow-dot"
            style={{
              left: f.left,
              width: f.size,
              height: f.size,
              animationDuration: f.dur,
              animationDelay: f.delay,
            }}
          />
        ))}
      </div>
      <div className="cdb-app-shell">
        <Header />
        <main className="cdb-main">
          <Routes>
            <Route path="/" element={<HomePageContent />} />
            <Route path="/sell" element={<SellWizard />} />
            <Route path="/sell/:categoryId" element={<SellWizard />} />
            <Route path="/contact" element={<ContactForm />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="*" element={<HomePageContent />} />
          </Routes>
        </main>
        <Footer />
        <OfferPopup />
      </div>
    </Router>
  );
}
