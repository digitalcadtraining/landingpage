// src/Components/Testimonials/Testimonials.jsx
import React, { useMemo, useState } from "react";
import {
  CheckCircle,
  Star,
  Sparkles,
  Clock,
  Users,
  BadgePercent,
} from "lucide-react";

function isImagePath(v) {
  if (!v) return false;
  const s = String(v).trim();
  // supports /images/... OR images/... OR http(s)
  return (
    s.startsWith("/") ||
    s.startsWith("images/") ||
    s.startsWith("http://") ||
    s.startsWith("https://")
  );
}

function getImgUrl(path) {
  // Works on domain root AND subfolder like /webinar-hour/
  const base = import.meta.env.BASE_URL || "/";
  const cleanBase = base.endsWith("/") ? base : base + "/";
  const cleanPath = String(path || "").replace(/^\/+/, "");
  return cleanBase + cleanPath;
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Khushal Kamble",
      role: "Jr. Design Engineer",
      company: "Motherson Sumi Systems",
      city: "Pune",
      image: "/images/Testimonials/KushalKamble.jpeg",
      previousRole: "Fresher",
      previousPackage: "NA",
      currentPackage: "₹3.5 LPA",
      story:
        "As a fresher, I was confused which domain to choose and I had only basic AutoCAD. DCT training gave me a clear roadmap and strong CATIA + NX fundamentals. The OEM-style projects helped me build confidence and speak properly in interviews. Within a short time, I cracked my first design role at Motherson. The portfolio and mock interview support made the difference.",
    },
    {
      name: "Shubhajeet",
      role: "Senior Design Engineer",
      company: "P2P Analysis",
      city: "Pune",
      image: "/images/Testimonials/shubhajit.jpeg",
      previousRole: "Fresher (Mechanical)",
      previousPackage: "Unemployed",
      currentPackage: "₹5.8 LPA",
      story:
        "After graduation I was not getting interview calls and I felt stuck. DCT made my profile strong with real portfolio projects like door trim and console. I learned how OEM workflow actually works, not just software commands. In interviews, I could explain design intent, tooling feasibility, and manufacturing points clearly. Because of that I got multiple offers and joined in a good role. This training gave me confidence and direction.",
    },
    {
      name: "Suvam Singh",
      role: "Product Design Specialist",
      company: "Sharda Motors",
      city: "Pune",
      image: "/images/Testimonials/SuvamSingh.jpeg",
      previousRole: "CAD Trainee",
      previousPackage: "₹2.8 LPA",
      currentPackage: "₹7.2 LPA",
      story:
        "I was working as a CAD trainee and doing basic models, but I had no real automotive exposure. DCT taught me complete OEM workflow from concept to B-side features and tooling checks. The mentor explained practical points like draft, parting line, ribs, doghouse, and assembly logic. Mock interviews improved my communication and confidence. With portfolio projects and proper guidance, I switched to a higher role with better package. Now I’m working on actual automotive parts.",
    },
    {
      name: "Vicky Kadam",
      role: "Product Designer",
      company: "PPAS Engineering",
      city: "Navi Mumbai",
      image: "/images/Testimonials/vickykadam.jpeg",
      rating: 5,
      previousRole: "Quality Engineer",
      previousPackage: "₹1.5 LPA",
      currentPackage: "₹5.8 LPA",
      story:
        "I was in quality and my growth was slow even after hard work. I wanted to switch to design but didn’t know the correct path and interview expectations. DCT covered everything step-by-step from surfaces to manufacturing drawings and real trim projects. My portfolio became my biggest strength and I started getting calls. The interview guidance and doubt support helped me stay consistent. I got selected quickly and shifted into a proper design career. It was a complete transformation for me.",
    },
    {
      name: "Abhijeet Anand",
      role: "Sr. Design Engineer",
      company: "TATA ELXSI",
      city: "Bangalore",
      image: "/images/Testimonials/abhijit_anand.png",
      rating: 5,
      previousRole: "Quality Engineer",
      previousPackage: "₹3.5 LPA",
      currentPackage: "₹6 LPA",
      story:
        "I was working in quality but I wanted a stable long-term domain with better growth. DCT helped me switch mindset from inspection work to design thinking. I learned OEM trim methodology, master sections, packaging, and manufacturing constraints. The portfolio projects helped me show real work instead of only saying I know software. Mock interviews and resume support improved my profile. With consistent practice I cracked interviews and moved into design role. Now I’m working in a better domain and feel confident about my career.",
    },
    {
      name: "Shubham Badave",
      role: "Design Engineer",
      company: "Capgemini",
      city: "Pune",
      image: "/images/Testimonials/shubham_badave.png",
      previousRole: "CAD Designer",
      previousPackage: "₹4.5 LPA",
      currentPackage: "₹6.2 LPA",
      story:
        "I was already working as a CAD designer but mostly doing repetitive tasks with limited learning. I wanted to enter core automotive plastic product design with real projects and better role. DCT training was very practical and industry focused—pillar trim, IP, console and complete workflow. I built a portfolio that looked like OEM work and learned how to explain design decisions. Interview preparation and guidance helped me present myself professionally. After training, I got a better opportunity and made the switch successfully. Best investment for my career growth.",
    },
    {
      name: "Akash Chavan",
      role: "R&D Body Design",
      company: "Force Motors",
      city: "Pune",
      image: "/images/Testimonials/akash_chavan.png",
      rating: 5,
      previousRole: "Drafter",
      previousPackage: "₹2.5 LPA",
      currentPackage: "₹3.2 LPA",
      story:
        "For a long time I was doing only 2D drafting and my growth was very slow. I wanted to move into 3D design and real product development but I lacked proper direction. DCT training helped me learn CATIA/NX workflow and build confidence through actual project work. I understood assemblies, design intent, and manufacturing constraints step-by-step. The mentor’s feedback improved my mistakes quickly and mock interviews prepared me well. After training, I got a role closer to design work and I can see my career moving forward. Now I’m finally in a domain with learning and growth.",
    },
    {
      name: "Rahul Kulkarni",
      role: "Sr. Design Engineer",
      company: "WIPRO",
      city: "Audswd",
      image: "/images/Testimonials/rahul_kulkarni.png",
      previousRole: "Quality Engineer",
      previousPackage: "₹3.5 LPA",
      currentPackage: "₹7 LPA",
      story:
        "I was in quality role and I felt my career was not growing the way I wanted. I decided to switch to automotive design but I needed proper portfolio and interview-level knowledge. DCT gave me strong training on plastic trim workflow, tooling feasibility, and real project execution. I learned how to present my work with correct explanation in interviews. Resume polishing and mock interview support helped me a lot. After consistent practice, I cracked interviews and moved into a higher package role. Now I’m working in a better domain with better growth and confidence.",
    },
    {
      name: "Akshay Ingale",
      role: "Sr. Design Engineer",
      company: "Segula Technologies",
      city: "Pune",
      image: "/images/Testimonials/akshay_ingale.png",
      rating: 5,
      previousRole: "Quality Engineer",
      previousPackage: "₹6.5 LPA",
      currentPackage: "₹7 LPA",
      story:
        "I was working in quality and wanted to shift into design to build a stronger long-term career. I knew switching is not easy without real projects and proper interview preparation. DCT helped me build an OEM-style portfolio and understand trim part design in a structured way. The mentor explained practical points that companies actually check during interviews. Doubt solving and mock interviews made me confident while speaking. After training, I started getting better opportunities and moved into design-focused role. Now I’m in a domain where my skills and career growth both improve.",
      duration: "last month",
    },
    {
      name: "Balraj K",
      role: "Sr. Design Engineer",
      company: "ALSTOM",
      city: "Chennai",
      image: "/images/Testimonials/balraj_k.png",
      previousRole: "Sr. Design Engineer",
      previousPackage: "₹12.5 LPA",
      currentPackage: "₹16 LPA",
      story:
        "I was already working as a design engineer but from a different domain and I wanted to upskill into automotive for better opportunities. DCT helped me understand automotive plastic product design workflow and industry expectations clearly. I learned proper trim part methodology, manufacturing constraints, and project presentation style. The portfolio approach and interview preparation helped me justify my domain switch with confidence. Because of this upskilling, I cracked a higher role with a better package. The training gave me clarity and made my profile stronger. It was a smart move for long-term growth.",
    },
    {
      name: "Arjit Dey",
      role: "Design Engineer",
      company: "3D Magic",
      city: "PUNE",
      image: "/images/Testimonials/arjit_dey.png",
      previousRole: "jobless",
      previousPackage: "NA",
      currentPackage: "₹3 LPA",
      story:
        "I was jobless and struggling to get interviews because I had no strong portfolio and no clear direction. DCT helped me start from basics and build skills step-by-step with real projects. I learned CATIA/NX workflow and understood how trim parts are designed for manufacturing. The mock interviews and resume support helped me present myself professionally. Once my portfolio was ready, I started getting calls and my confidence improved. I cracked my first job in design and now I’m working in a better domain. This training gave me a fresh start and a clear career path.",
    },
    {
      name: "Mohsin Reghiwale",
      role: "Design Engineer",
      company: "Pioneer Design",
      city: "Pune",
      image: "/images/Testimonials/mohsin.png",
      previousRole: "Quality Engineer",
      previousPackage: "₹2.5 LPA",
      currentPackage: "₹3.5 LPA",
      story:
        "I was in quality role and I felt my career was not growing the way I wanted. I decided to switch to automotive design but I needed proper portfolio and interview-level knowledge. DCT gave me strong training on plastic trim workflow, tooling feasibility, and real project execution. I learned how to present my work with correct explanation in interviews. Resume polishing and mock interview support helped me a lot. After consistent practice, I cracked interviews and moved into a higher package role. Now I’m working in a better domain with better growth and confidence.",
    },
  ];

  const PAGE_SIZE = 3;

  const [page, setPage] = useState(0);
  const [phase, setPhase] = useState("idle"); // idle | out | in
  const [animKey, setAnimKey] = useState(0);
  const [busy, setBusy] = useState(false);

  const totalPages = Math.max(1, Math.ceil(testimonials.length / PAGE_SIZE));

  const visible = useMemo(() => {
    const start = (page % totalPages) * PAGE_SIZE;
    return testimonials.slice(start, start + PAGE_SIZE);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, totalPages, testimonials.length]);

  const buttonText =
    page + 1 >= totalPages
      ? "Show more students (restart)"
      : "Show more students";

  const next = async () => {
    if (busy || testimonials.length <= PAGE_SIZE) return;
    setBusy(true);

    setPhase("out");
    await wait(320);

    setPage((p) => (p + 1) % totalPages);
    setAnimKey((k) => k + 1);

    setPhase("in");
    await wait(420);

    setPhase("idle");
    setBusy(false);
  };

  return (
    <section className="px-4 sm:px-6 py-16 sm:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/20 border border-green-400/30 rounded-full mb-4">
            <CheckCircle className="w-4 h-4 text-green-400" />
            <span className="text-green-400 text-sm font-semibold">
              Real Success Stories • Real Transformations
            </span>
          </div>
        </div>

        <h2 className="text-2xl sm:text-4xl font-bold text-center mb-3">
          <span className="text-blue-400">Success</span> Community
        </h2>

        <p className="text-slate-300 text-center mb-10 sm:mb-12 text-base sm:text-lg">
          Recent Students who transformed their careers • Verified testimonials
        </p>

        {/* ===== Placement Ratio (Overlap badge, text always visible) ===== */}
        <div className="mb-10 sm:mb-12 flex justify-center">
          <div className="w-full max-w-[360px] sm:max-w-[420px]">
            <div className="grid grid-cols-2 gap-4">
              {[
                { pct: "91%", year: "Year 2023–2024" },
                { pct: "99%", year: "Year 2024–2025" },
              ].map((x, i) => (
                <div key={i} className="relative pt-6">
                  {/* Badge (overlaps card) */}
                  <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-[10%] z-10">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#007BBF] flex items-center justify-center shadow-lg ring-4 ring-slate-900/40">
                      <span className="text-white text-sm sm:text-base font-extrabold">
                        {x.pct}
                      </span>
                    </div>
                  </div>

                  {/* Card (extra top padding so text is never hidden) */}
                  <div className="bg-white rounded-2xl px-3 pt-8 pb-5 sm:px-4 sm:pt-9 sm:pb-6 shadow-lg shadow-black/20 text-center">
                    <p className="text-sm sm:text-base font-bold text-slate-900">
                      {x.year}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ====== PLACED IN TRUST LOGOS (NO BREAK, FULL LOOP, 2 ROWS MEETING) ====== */}
        <div className="mb-10 sm:mb-12 overflow-hidden">
          <p className="text-xs uppercase tracking-wider text-slate-400 text-center mb-4">
            OUR STUDENTS ARE PLACED IN
          </p>

          {(() => {
            const row1 = [
              "/images/company/tata-motors.svg",
              "/images/company/motherson.svg",
              "/images/company/segula.png",
              "/images/company/force.svg",
              "/images/company/wipro.svg",
              "/images/company/sharda.svg",
              "/images/company/hcl.svg",
              "/images/company/alstom.png",
              "/images/company/capgemini.svg",
              "/images/company/tataelxsi.svg",
              "/images/company/bajaj.png",
              "/images/company/faurecia.svg",
              "/images/company/hcl.svg",
              "/images/company/mahindra.svg",
              "/images/company/p2p.png",
            ];

            const row2 = [
              "/images/company/capgemini.svg",
              "/images/company/tataelxsi.svg",
              "/images/company/motherson.svg",
              "/images/company/segula.png",
              "/images/company/futuretech.png",
              "/images/company/alstom.png",
              "/images/company/tata-motors.svg",
              "/images/company/bajaj.png",
              "/images/company/faurecia.svg",
              "/images/company/hcl-logo.svg",
              "/images/company/p2p.png",
              "/images/company/brightbrothers.png",
              "/images/company/mahindra.svg",
              "/images/company/shardamotos.png",
            ];

            const Logo = ({ src, i }) => (
              <img
                key={i}
                src={getImgUrl(src)}
                alt="Company logo"
                className="h-9 sm:h-10 md:h-11 w-auto opacity-85 hover:opacity-100 transition"
                style={{ filter: "brightness(1.15) contrast(1.08)" }}
                loading="lazy"
                onError={(e) => {
                  // hide only missing images without breaking the marquee
                  e.currentTarget.style.display = "none";
                }}
              />
            );

            const Row = ({ items, direction }) => (
              <div className="relative overflow-hidden">
                {/* Edge fades */}
                <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-14 bg-gradient-to-r from-slate-900 to-transparent z-10" />
                <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-14 bg-gradient-to-l from-slate-900 to-transparent z-10" />

                {/* Track */}
                <div className={`marqueeTrack ${direction}`}>
                  {/* Group A */}
                  <div className="marqueeGroup">
                    {items.map((src, i) => (
                      <Logo key={`a-${i}`} src={src} i={i} />
                    ))}
                  </div>

                  {/* Group B (duplicate for perfect infinite loop) */}
                  <div className="marqueeGroup" aria-hidden="true">
                    {items.map((src, i) => (
                      <Logo key={`b-${i}`} src={src} i={i} />
                    ))}
                  </div>
                </div>
              </div>
            );

            return (
              <div className="space-y-3">
                <Row items={row1} direction="toRight" />
                <Row items={row2} direction="toLeft" />

                <style>{`
          /* Track holds two groups side-by-side */
          .marqueeTrack{
            display:flex;
            width:max-content;
            align-items:center;
            will-change:transform;
          }

          /* Each group is one full set of logos */
          .marqueeGroup{
            display:inline-flex;
            align-items:center;
            gap: 2.2rem;          /* tighter gap = looks fuller */
            padding-right: 2.2rem; /* spacing between group A and B */
            white-space: nowrap;
          }

          /* Keyframes move exactly ONE full group width */
          @keyframes scrollLeft {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          @keyframes scrollRight {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0); }
          }

          /* IMPORTANT: Since track has two identical groups,
             translating by -50% is exactly one group width */
          .toLeft { animation: scrollLeft 18s linear infinite; }
          .toRight { animation: scrollRight 18s linear infinite; }

          /* Smoothness */
          .toLeft, .toRight { backface-visibility:hidden; transform: translateZ(0); }

          /* Optional: slow on mobile slightly */
          @media (max-width: 640px){
            .toLeft { animation-duration: 20s; }
            .toRight { animation-duration: 20s; }
            .marqueeGroup{ gap: 1.6rem; padding-right:1.6rem; }
          }
        `}</style>
              </div>
            );
          })()}
        </div>
        

        {/* Cards area */}
        <div className="relative">
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-r from-slate-900 to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-l from-slate-900 to-transparent z-10" />

          <div
            key={animKey}
            className={[
              "grid gap-6",
              "md:grid-cols-2 lg:grid-cols-3",
              phase === "out" ? "anim-fade-down-out" : "",
              phase === "in" ? "anim-fade-up-in" : "",
              phase === "idle" ? "opacity-100 translate-y-0" : "",
            ].join(" ")}
          >
            {visible.map((t, i) => {
              const useImg = isImagePath(t.image);
              const src = useImg ? getImgUrl(t.image) : null;
              const fallback = getImgUrl("images/Testimonials/default.png");

              return (
                <div
                  key={`${t.name}-${i}`}
                  className={[
                    "bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-6 backdrop-blur-sm",
                    "transition-transform duration-300 hover:-translate-y-1.5",
                    "card-pop",
                  ].join(" ")}
                  style={{ animationDelay: `${i * 70}ms` }}
                >
                  {/* Header with Image/Emoji & Rating */}
                  <div className="flex items-start gap-4 mb-4">
                    {useImg ? (
                      <img
                        src={src}
                        alt={t.name}
                        className="w-14 h-14 rounded-2xl object-cover border border-white/10 bg-white/5 shrink-0"
                        loading="lazy"
                        onError={(e) => {
                          if (e.currentTarget.src !== fallback) {
                            e.currentTarget.src = fallback;
                          }
                        }}
                      />
                    ) : (
                      <div className="w-14 h-14 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center text-3xl shrink-0">
                        {t.image}
                      </div>
                    )}

                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-lg text-white truncate">
                        {t.name}
                      </h3>

                      <p className="text-sm text-blue-400 font-semibold">
                        {t.role}
                      </p>

                      <p className="text-xs text-slate-400">
                        {t.company} • {t.city}
                      </p>

                      <div className="flex gap-1 mt-2">
                        {Array.from({ length: Number(t.rating) || 0 }).map(
                          (_, j) => (
                            <Star
                              key={j}
                              className="w-4 h-4 fill-yellow-400 text-yellow-400"
                            />
                          ),
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Journey Stats */}
                  <div className="grid grid-cols-2 gap-3 mb-4 p-3 bg-white/5 rounded-xl border border-white/10">
                    <div>
                      <p className="text-xs text-slate-400">Previous Role</p>
                      <p className="text-sm font-semibold text-slate-200">
                        {t.previousRole}
                      </p>
                      <p className="text-xs text-orange-400">
                        {t.previousPackage}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-400">Current Role</p>
                      <p className="text-sm font-semibold text-white">
                        {String(t.role || "").split(" ")[0]}
                      </p>
                      <p className="text-xs text-green-400 font-bold">
                        {t.currentPackage}
                      </p>
                    </div>
                  </div>

                  {/* Story */}
                  <p className="text-sm text-slate-200 mb-4 leading-relaxed italic">
                    "{t.story}"
                  </p>

                  {/* ✅ FIXED: Skills (guarded) */}
                  {Array.isArray(t.skills) && t.skills.length > 0 && (
                    <div className="mb-3">
                      <p className="text-xs text-slate-400 mb-2 flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        Skills Mastered:
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {t.skills.map((skill, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-blue-500/20 border border-blue-400/30 rounded-md text-xs text-blue-300 font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Duration */}
                  <div className="flex items-center justify-between text-xs text-slate-400 pt-3 border-t border-white/10">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {t.duration || "Recently"}
                    </span>
                    <span className="text-green-400 font-semibold">
                      ✓ Verified Student
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Button */}
          <div className="mt-10 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={next}
              disabled={busy || testimonials.length <= PAGE_SIZE}
              className={[
                "px-6 sm:px-8 py-3.5 sm:py-4",
                "bg-gradient-to-r from-orange-500 to-amber-500",
                "rounded-xl font-semibold text-base sm:text-lg",
                "flex items-center justify-center gap-2",
                "shadow-lg shadow-orange-500/30",
                "hover:shadow-orange-500/50 transition-all duration-300",
                "active:scale-[0.99]",
                "disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:shadow-orange-500/30",
              ].join(" ")}
            >
              <Users className="w-5 h-5 text-white" />
              {buttonText}
              <BadgePercent className="w-5 h-5 text-white opacity-90" />
            </button>

            <p className="text-xs text-slate-400">
              {/* Showing {Math.min(PAGE_SIZE, testimonials.length)} of{" "}
              {testimonials.length} verified students */}
            </p>
          </div>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeDownOut {
          0%   { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
          100% { opacity: 0; transform: translateY(18px) scale(0.985); filter: blur(2px); }
        }
        @keyframes fadeUpIn {
          0%   { opacity: 0; transform: translateY(22px) scale(0.985); filter: blur(2px); }
          100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
        }
        .anim-fade-down-out { animation: fadeDownOut 320ms ease-in forwards; }
        .anim-fade-up-in { animation: fadeUpIn 420ms cubic-bezier(.2,.9,.2,1) both; }

        @keyframes cardPop {
          0%   { opacity: 0; transform: translateY(14px) scale(0.99); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .card-pop { animation: cardPop 520ms cubic-bezier(.2,.9,.2,1) both; }
      `}</style>
    </section>
  );
}
