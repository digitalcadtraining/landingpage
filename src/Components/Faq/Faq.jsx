import React, { useMemo, useRef, useState, useLayoutEffect } from "react";
import { Plus, MessageCircle } from "lucide-react";

function FAQItem({ item, isOpen, onToggle, whatsappNumber, utm }) {
  const contentRef = useRef(null);
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    const update = () => {
      setHeight(el.scrollHeight);
    };

    requestAnimationFrame(update);

    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [isOpen, item]);

  const whatsappLink = useMemo(() => {
    const utmLine =
      Object.keys(utm).length > 0
        ? `\nUTM: ${Object.entries(utm)
            .map(([k, v]) => `${k}=${v}`)
            .join(" | ")}`
        : "";

    const finalText = `${item.whatsappText}${utmLine}`;

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      finalText,
    )}`;
  }, [item.whatsappText, whatsappNumber, utm]);

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
      >
        <span className="font-semibold text-lg text-slate-900 dark:text-white">
          {item.q}
        </span>

        <Plus
          className={`w-5 h-5 shrink-0 text-slate-700 dark:text-slate-200 transition-transform duration-300 ${
            isOpen ? "rotate-45" : "rotate-0"
          }`}
        />
      </button>

      <div
        className="overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out"
        style={{
          maxHeight: isOpen ? `${height}px` : "0px",
          opacity: isOpen ? 1 : 0,
        }}
      >
        <div
          ref={contentRef}
          className="px-6 py-5 border-t border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400"
        >
          {item.a}

          <div className="mt-5">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-gradient-to-r from-green-500 to-green-600 rounded-xl font-semibold text-white shadow-lg shadow-green-500/25 active:scale-95 transition-transform hover:scale-[1.02]"
            >
              <MessageCircle className="w-5 h-5" />
              Connect on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FaqSection() {
  const whatsappNumber = "918591719044";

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

  const faqs = useMemo(
    () => [
      {
        q: "Am I eligible for this program?",
        whatsappText:
          "Hi DCT, I came from FAQ - Am I eligible? Please tell me whether this course is suitable for my background.",
        a: (
          <>
            <p className="mb-3">
              <span className="font-semibold">
                This program is designed for:
              </span>
            </p>

            <ul className="list-disc pl-5 space-y-2">
              <li>Mechanical Engineering BE / Diploma freshers</li>
              <li>Students or professionals with career gaps</li>
              <li>Engineers from Production, Quality, Manufacturing</li>
              <li>Professionals switching into design domain</li>
              <li>Mechanical students who want early job readiness</li>
            </ul>

            <p className="mt-4 text-slate-600 dark:text-slate-300">
              Even if you are starting from zero, you can join if you are
              serious about building a design career.
            </p>
          </>
        ),
      },

      {
        q: "Do I need CAD basics?",
        whatsappText:
          "Hi DCT, I came from FAQ - Do I need CAD basics? Can I start from zero?",
        a: (
          <>
            <p className="mb-3">
              <span className="font-semibold">
                No prior CAD knowledge required.
              </span>
            </p>

            <ul className="list-disc pl-5 space-y-2">
              <li>Foundation concepts explained first</li>
              <li>Step-by-step practical training</li>
              <li>Assignments and practice included</li>
              <li>Mentor guidance throughout learning</li>
            </ul>
          </>
        ),
      },

      {
        q: "What if I miss a class?",
        whatsappText: "Hi DCT, I came from FAQ - What if I miss a class?",
        a: (
          <>
            <ul className="list-disc pl-5 space-y-2">
              <li>All sessions will be recorded</li>
              <li>
                You get recording access in just 5-10 minutes after live session
              </li>
              <li>While Practicing doubts will be resolved by tutor</li>
            </ul>
          </>
        ),
      },

      {
        q: "What software will I learn?",
        whatsappText: "Hi DCT, I came from FAQ - What software will I learn?",
        a: (
          <>
            <p className="mb-3">Industry standard software is covered.</p>

            <ul className="list-disc pl-5 space-y-2">
              <li>CATIA V5 – 7 Projects</li>
              <li>Siemens NX – 5 Projects</li>
              <li>Real automotive design workflow</li>
              <li>Industry-relevant project portfolio</li>
            </ul>
          </>
        ),
      },

      {
        q: "How does job assistance work?",
        whatsappText: "Hi DCT, I came from FAQ - Job assistance details.",
        a: (
          <>
            <ul className="list-disc pl-5 space-y-2">
              <li>250+ Genuine HR contacts</li>
              <li>Portfolio, Resume building, online/offline Mock Interviews special session</li>
              <li>Genuine Unlimited opportunities will be shared, untill you get deserving job</li>
            </ul>
          </>
        ),
      },

      {
        q: "Is EMI available?",
        whatsappText: "Hi DCT, I came from FAQ - EMI details.",
        a: (
          <>
            <p className="mb-3">Yes, EMI options are available.</p>

            <ul className="list-disc pl-5 space-y-2">
              <li>Flexible payment options with no extra processing fees</li>
              <li>two EMI can be paid</li>
            </ul>
          </>
        ),
      },

      {
        q: "How do I enroll?",
        whatsappText: "Hi DCT, I came from FAQ - Enrollment process.",
        a: (
          <>
            <ul className="list-disc pl-5 space-y-2">
              <li>Connect via WhatsApp</li>
              <li>Discuss your background</li>
              <li>Understand course details</li>
              <li>Confirm registration</li>
              <li>Get onboarding instructions</li>
            </ul>
          </>
        ),
      },
    ],
    [],
  );

  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  const fullDetailsLink = useMemo(() => {
    const text =
      "Hi DCT, I want full details about the Automotive Plastic Product Design course.";

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
  }, [whatsappNumber]);

  return (
    <section
      id="faq"
      className="py-20 px-6 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-4xl font-bold mb-3">
            <span className="text-blue-500 dark:text-blue-400">Frequently</span>{" "}
            Asked Questions
          </h2>

          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            Everything you need to know before starting your Automotive Product
            Design journey
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((item, idx) => (
            <FAQItem
              key={item.q}
              item={item}
              isOpen={openIndex === idx}
              onToggle={() => toggle(idx)}
              whatsappNumber={whatsappNumber}
              utm={utm}
            />
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href={fullDetailsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-green-500 to-green-600 rounded-xl font-semibold text-white shadow-lg shadow-green-500/25 hover:scale-[1.02]"
          >
            <MessageCircle className="w-5 h-5" />
            Get Full Course Details on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
