import React from "react";
import { Linkedin, Briefcase, Award, ShieldCheck } from "lucide-react";

export default function TutorProfileSection() {
  // ✅ Edit these anytime
  const tutor = {
    name: "Mr. Balkrishna Dhuri",
    title: "Automotive Plastic Product Design Mentor",
    experience: "12+ Years Experience",
    highlights: [
      "Automotive Plastic Product Design (Interior & Trim)",
      "Worked with 3–4 OEM/Tier-1 level companies",
      "OEM-style workflows: Door Trim, B-Pillar, Console, IP, Map Pocket",
      "Mentored 1000+ engineers with job-focused training approach",
    ],
    linkedinUrl: "https://www.linkedin.com/in/your-linkedin-id/", // ✅ replace with real
  };

  return (
    <section className="px-4 sm:px-6 py-16 sm:py-20 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-4xl font-bold text-center mb-3">
          Meet Your <span className="text-blue-400">Tutor</span>
        </h2>
        <p className="text-slate-300 text-center mb-10 text-base sm:text-lg">
          Learn directly from an industry mentor with real OEM-level experience.
        </p>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left card */}
          <div className="lg:col-span-5 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8 card-hover">
            <div className="flex items-start gap-4">
              {/* Avatar placeholder */}
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/30 to-cyan-500/20 border border-blue-400/20 flex items-center justify-center">
                <Award className="w-7 h-7 text-blue-300" />
              </div>

              <div className="min-w-0">
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {tutor.name}
                </h3>
                <p className="text-slate-300 mt-1">{tutor.title}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-500/15 border border-blue-500/25 rounded-full text-blue-200 text-xs sm:text-sm font-semibold">
                    <Briefcase className="w-4 h-4" /> {tutor.experience}
                  </span>
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-500/15 border border-green-500/25 rounded-full text-green-200 text-xs sm:text-sm font-semibold">
                    <ShieldCheck className="w-4 h-4" /> Industry Mentor
                  </span>
                </div>

                <div className="mt-6">
                  <a
                    href={tutor.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl font-semibold transition-all hover:scale-[1.02]"
                  >
                    <Linkedin className="w-5 h-5 text-cyan-300" />
                    View LinkedIn Profile
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right info card */}
          <div className="lg:col-span-7 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8 card-hover">
            <h4 className="text-lg sm:text-xl font-bold text-white mb-4">
              Professional Summary
            </h4>

            <ul className="space-y-3">
              {tutor.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-slate-300"
                >
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-blue-400 flex-shrink-0" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-400/15 rounded-2xl p-5">
              <p className="text-slate-200 font-semibold">
                What you will get from this mentorship:
              </p>
              <p className="text-slate-300 mt-2">
                Real industrial approach, correct interview preparation, portfolio
                direction, and guidance until you become job-ready in Automotive
                Plastic Product Design.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}