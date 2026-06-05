import React, { useEffect, useMemo, useState } from "react";
import "./index.css";

import {
  BadgePercent,
  Phone,
} from "lucide-react";

import WebinarHourOfferSection from "./Components/webinar-offer/WebinarHourOfferSection";
import ProjectsSection from "./Components/Projects/Projects";
import TrustVerifySection from "./Components/SocialTrust/SocialTrust";
import SyllabusTabs50 from "./Components/Syllabus/Syllabus";
import TestimonialsSection from "./Components/Testimonials/Testimonials";
import TutorProfileSection from "./Components/TutorProfile/TutorProfile";
import FaqSection from "./Components/Faq/Faq";
import DemoWatchSection from "./Components/DemoWatch/DemoWatch";

export default function App() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // =========================
  // CONFIG
  // =========================

  const whatsappNumber = "918591719044";
  const isSpecialOfferActive = true;

  const specialOfferCtaText = "🔥 Get Final June Access Details";
  const regularOfferCtaText = "📘 Get Program Details";

  const getCtaText = () =>
    isSpecialOfferActive ? specialOfferCtaText : regularOfferCtaText;

  // =========================
  // UTM CAPTURE
  // =========================

  const utm = useMemo(() => {
    const p = new URLSearchParams(window.location.search);
    const keys = [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_content",
      "utm_term",
    ];
    const obj = {};
    keys.forEach((k) => {
      const v = p.get(k);
      if (v) obj[k] = v;
    });
    return obj;
  }, []);

  const prefilled = useMemo(() => {
    const utmLine = Object.keys(utm).length
      ? `\nUTM: ${Object.entries(utm)
          .map(([k, v]) => `${k}=${v}`)
          .join(" | ")}`
      : "";
    return encodeURIComponent(
      `Hi DCT, I'm interested in Plastic Product Design. I want to discuss more about it, my work background, and how to switch to this domain.${utmLine}`
    );
  }, [utm]);

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${prefilled}`;

  return (
    /*
      ✅ overflow-x: clip instead of overflow-x: hidden.
         `hidden` creates a NEW scroll container which silently breaks
         window.scrollTo and scrollIntoView for all child elements.
         `clip` visually clips the same content without that side-effect.
    */
    <div
      className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white"
      style={{ overflowX: "clip" }}
    >
      {/* HERO */}
      <section className="px-4 sm:px-6 pt-12 pb-12">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-3xl sm:text-5xl font-bold mb-4">
            Become Job-Ready in <br />
            <span className="text-blue-400">
              Automotive Plastic Product Design
            </span>
          </h1>

          <p className="text-slate-300 mb-6">
            OEM-level projects • CATIA + NX • Portfolio • Placement Support
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#discount"
              className="cta-attention px-6 py-3 bg-orange-500 rounded-xl font-bold flex items-center justify-center gap-2"
            >
              <BadgePercent className="w-5 h-5" />
              {getCtaText()}
            </a>

            <a href="#trust" className="px-6 py-3 bg-white/10 rounded-xl">
              Check Trusted Platforms
            </a>
          </div>
        </div>
      </section>

      {/* SECTIONS */}
      <SyllabusTabs50 />
      <ProjectsSection />
      <DemoWatchSection
        youtubeUrl="https://youtu.be/PQYdiDVfZVA"
        youtubeEmbedUrl="https://youtu.be/PQYdiDVfZVA"
      />

      {/* ✅ Hash scroll (#dis) is handled inside this component via a ref */}
      <WebinarHourOfferSection />

      <TrustVerifySection />
      <TestimonialsSection />
      <FaqSection />

      <footer className="text-center py-10 text-slate-400">
        © {new Date().getFullYear()} Digital CAD Training
      </footer>

      {/* MOBILE CTA */}
      <div className="fixed bottom-0 left-0 right-0 sm:hidden p-3 bg-slate-900">
        <a
          href="tel:+917977508768"
          className="w-full bg-green-500 py-3 rounded-xl flex items-center justify-center gap-2"
        >
          <Phone className="w-5 h-5" />
          Call Now
        </a>
      </div>
    </div>
  );
}