import React from "react";
import {
  ShieldCheck,
  BadgeCheck,
  Instagram,
  Youtube,
  Linkedin,
  MessageCircle,
} from "lucide-react";

export default function TrustSection({ whatsappLink }) {
  const tutorLinkedIn = "https://www.linkedin.com/in/balkrishnadhuri/";
  const igUrl = "https://www.instagram.com/digital_cad_training/"
  const ytUrl ="https://www.youtube.com/@digitalcadtraining5576/"
  const liUrl = "https://www.linkedin.com/posts/mechanical-engineering-design-hub_be-job-ready-in-2025-learn-automotive-plastic-activity-7277601250018275328-IsvF?utm_source=share&utm_medium=member_android"

  const socials = [
    {
      icon: Instagram,
      label: "Instagram • 15k+ ",
      sub: "Job Openings Reels + updates",
      color: "from-pink-500 to-purple-500",
      href: igUrl,
    },
    {
      icon: Youtube,
      label: "YouTube • 12k+ ",
      sub: "Free trainings",
      color: "from-red-500 to-red-600",
      href: ytUrl,
    },
    {
      icon: Linkedin,
      label: "LinkedIn Page • 4 lakh+ ",
      sub: "Free Genuine daily job support",
      color: "from-blue-600 to-blue-700",
      href: liUrl,
    },
  ];

  return (
    <section id="trust" className="px-4 sm:px-6 py-16 sm:py-20 bg-slate-900/50">
      <div className="max-w-6xl mx-auto">
        {/* Top badge */}
        <div className="text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/20 border border-green-400/30 rounded-full mb-4">
            <ShieldCheck className="w-4 h-4 text-green-400" />
            <span className="text-green-400 text-sm font-semibold">
              Trusted by 5 lakhs global mechanical community
            </span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-bold text-white">
            Trust you can <span className="text-blue-400">verify.</span>
          </h2>

          <p className="mt-2 text-slate-300 max-w-2xl mx-auto">
            Free content + community support across platforms.
          </p>
        </div>

        {/* Main trust card */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8 card-hover">
          {/* Tutor LinkedIn FIRST */}
          {/* Tutor LinkedIn FIRST */}
          {/* Tutor LinkedIn FIRST */}
          <div className="flex justify-center mb-6">
            <a
              href={tutorLinkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden bg-[#0A1F33] border border-blue-500/30 rounded-xl px-7 py-5 text-center transition-all card-hover hover:bg-[#0F2A45] hover:border-blue-400/50"
            >
              {/* Social proof badge */}
              <div className="mb-3">
                <span className="text-[10px] uppercase tracking-widest bg-blue-500/20 text-blue-300 border border-blue-400/20 px-3 py-1 rounded-full">
                  Trusted by 80,000+ Mechanical Engineers
                </span>
              </div>

              {/* LinkedIn Icon */}
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center mx-auto mb-3 shadow-md shadow-blue-600/30 group-hover:scale-110 transition">
                <Linkedin className="w-6 h-6 text-white" />
              </div>

              <p className="text-[11px] uppercase tracking-widest text-blue-300/80">
                Mentor LinkedIn Profile
              </p>

              <p className="text-lg font-semibold text-white mt-1">
                80K+ Followers
              </p>

              <div className="w-8 h-[1px] bg-blue-500/40 mx-auto my-2 opacity-80"></div>

              <p className="text-xs text-slate-300 leading-relaxed">
                12+ Years Automotive Product Design <br />
                FREE Daily Job Posting & Career Guidance
              </p>
            </a>
          </div>

          {/* Social tiles */}
          <div className="grid sm:grid-cols-3 gap-4">
            {socials.map((s, i) => {
              const isValid =
                typeof s.href === "string" && s.href.trim().startsWith("http");

              return (
                <a
                  key={i}
                  href={isValid ? s.href : undefined}
                  target={isValid ? "_blank" : undefined}
                  rel={isValid ? "noopener noreferrer" : undefined}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5 text-center transition-all card-hover hover:bg-white/10"
                >
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${s.color} rounded-xl flex items-center justify-center mx-auto mb-3`}
                  >
                    <s.icon className="w-6 h-6 text-white" />
                  </div>

                  <div className="font-semibold text-white">{s.label}</div>
                  <div className="text-sm text-slate-400">{s.sub}</div>
                </a>
              );
            })}
          </div>

          {/* WhatsApp CTA */}
          {whatsappLink && (
            <div className="text-center mt-7">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 rounded-xl font-semibold button-hover shadow-lg shadow-green-500/20 text-white"
              >
                <MessageCircle className="w-5 h-5" /> Talk to us on WhatsApp
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
