// src/Components/Projects/Projects.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
function asset(p) {
  return `${import.meta.env.BASE_URL}${p}`;
}

function useInView(options = { threshold: 0.15 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    }, options);

    io.observe(el);
    return () => io.disconnect();
  }, [options]);

  return { ref, inView };
}


function ProjectFlipCard({ project, index }) {
  const [flipped, setFlipped] = useState(false);
  const { ref, inView } = useInView();

  const tag = project.tag || "OEM Project";
  const area = project.area || "Automotive Trims";
  const desc = project.desc || "Tap to see real in-car position.";
  const bullets = Array.isArray(project.points) ? project.points : [];

  return (
    <div
      ref={ref}
      className={[
        "opacity-0 translate-y-4",
        inView ? "animate-[fadeInUp_.6s_ease-out_forwards]" : "",
      ].join(" ")}
      style={{ animationDelay: `${Math.min(index * 70, 280)}ms` }}
    >
      <button
        type="button"
        onClick={() => setFlipped((v) => !v)}
        className={[
          "w-full text-left",
          "transition-transform duration-300",
          "hover:-translate-y-2",
          "active:scale-[0.99]",
        ].join(" ")}
        aria-label={`Flip card: ${project.title}`}
      >
        <div
          className={[
            "relative rounded-2xl overflow-hidden",
            "bg-white/5 backdrop-blur-sm border border-white/10",
            "card-hover", // ✅ uses your global style (same as WHY tiles)
          ].join(" ")}
        >
          {/* 3D stage */}
          <div
            className="relative h-[300px] sm:h-[330px]"
            style={{ perspective: "1400px" }}
          >
            <div
              className={[
                "absolute inset-0",
                "transition-transform duration-700",
                "[transform-style:preserve-3d]",
                flipped ? "[transform:rotateY(180deg)]" : "",
              ].join(" ")}
            >
              {/* FRONT */}
              <div className="absolute inset-0 [backface-visibility:hidden]">
                <div className="relative h-full">
                  <img
                    src={asset(project.frontImage)}
                    alt={project.frontAlt || project.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />

                  {/* overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  {/* top tag */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-2 rounded-full bg-orange-500/20 border border-orange-500/30 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-orange-200">
                      {tag}
                    </span>
                  </div>

                  {/* bottom text */}
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="font-display text-xl sm:text-[22px] font-semibold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-white/80">{desc}</p>

                    <div className="mt-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/75">
                      Tap to flip →
                      <span className="inline-block h-2 w-2 rounded-full bg-orange-300/80 animate-pulse" />
                    </div>
                  </div>
                </div>
              </div>

              {/* BACK */}
              <div className="absolute inset-0 [transform:rotateY(180deg)] [backface-visibility:hidden]">
                <div className="relative h-full">
                  <img
                    src={asset(project.backImage)}
                    alt={project.backAlt || `${project.title} in-car position`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-2 rounded-full bg-blue-500/20 border border-blue-500/30 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                      In-car position
                    </span>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    {bullets.length ? (
                      <>
                        <h4 className="text-base font-semibold text-white">
                          What you’ll validate
                        </h4>
                        <ul className="mt-2 space-y-1.5 text-sm text-white/85">
                          {bullets.slice(0, 4).map((pt) => (
                            <li key={pt} className="flex gap-2">
                              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/70" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <p className="text-sm text-white/85">
                        Flip back to view CAD model.
                      </p>
                    )}

                    <div className="mt-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/75">
                      ← Tap to go back
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ✅ premium shine like your other sections */}
            <div className="pointer-events-none absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300">
              <div className="absolute -left-24 top-10 h-48 w-48 rounded-full bg-orange-500/10 blur-3xl" />
              <div className="absolute -right-24 bottom-8 h-52 w-52 rounded-full bg-blue-500/10 blur-3xl" />
            </div>

            {/* ✅ running shine strip */}
            <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="shine-strip absolute -left-1/2 top-0 h-full w-2/3" />
            </div>
          </div>

          {/* footer meta */}
          <div className="flex items-center justify-between gap-3 px-5 py-4 border-t border-white/10">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">
                {project.short || project.title}
              </p>
              <p className="text-xs text-slate-300/70 truncate">{area}</p>
            </div>

            <span className="shrink-0 rounded-full bg-white/10 border border-white/10 px-3 py-1 text-xs font-semibold text-white/80">
              Project {project.no}
            </span>
          </div>
        </div>
      </button>
    </div>
  );
}

export default function ProjectsSection() {
  // ✅ same image names (p01..p08) + same folder path style
  const projects = useMemo(
    () => [
      {
        no: "01",
        title: "Seat Recliner Cover",
        short: "Seat side trim cover",
        frontImage: "images/Projects/p01-cad.png",
        backImage: "images/Projects/p01-car.png",
        area: "Seat Trims",
        tag: "Seat Trims",
        desc: "OEM CAD + real position reference.",
      },
      {
        no: "02",
        title: "Fuse Box Cover",
        short: "Dashboard Trim",
        frontImage: "images/Projects/p02-cad.png",
        backImage: "images/Projects/p02-car.png",
        area: "IP / Dashboard",
        tag: "Dashboard",
      },
      {
        no: "03",
        title: "Cup Holder",
        short: "Console Trim",
        frontImage: "images/Projects/p03-cad.png",
        backImage: "images/Projects/p03-car.png",
        area: "Center Console",
        tag: "Console",
      },
      {
        no: "04",
        title: "Central FACIA",
        short: "Dashboard Trim",
        frontImage: "images/Projects/p04-cad.png",
        backImage: "images/Projects/p04-car.png",
        area: "IP / Dashboard",
        tag: "Dashboard",
      },
      {
        no: "05",
        title: "Map Pocket",
        short: "Door storage pocket",
        frontImage: "images/Projects/p05-cad.png",
        backImage: "images/Projects/p05-car.png",
        area: "Door Trims",
        tag: "Door Trims",
      },
      {
        no: "06",
        title: "Armrest Module",
        short: "Door armrest zone",
        frontImage: "images/Projects/p06-cad.png",
        backImage: "images/Projects/p06-car.png",
        area: "Door Trims",
        tag: "Door Trims",
      },
      {
        no: "07",
        title: "B-Pillar Upper Trim",
        short: "Pillar trim",
        frontImage: "images/Projects/p07-cad.png",
        backImage: "images/Projects/p07-car.png",
        area: "Pillar Trims",
        tag: "Pillar Trims",
      },
      {
        no: "08",
        title: "Tailgate Inner Trim",
        short: "Tailgate inner panel",
        frontImage: "images/Projects/p08-cad.png",
        backImage: "images/Projects/p08-car.png",
        area: "Tailgate Trims",
        tag: "Tailgate",
      },
      {
        no: "09",
        title: "Front Bumper",
        short: "Bumper Trim",
        frontImage: "images/Projects/p09-cad.png",
        backImage: "images/Projects/p09-car.png",
        area: "Front Bumper",
        tag: "Dashboard",
      },
    ],
    []
  );

  return (
    <section id="projects" className="px-4 sm:px-6 py-16 sm:py-20">
      <div className="max-w-6xl mx-auto">
        {/* header matches your landing page style */}
        <div className="text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/20 border border-orange-500/30 rounded-full mb-4">
            <span className="w-2 h-2 bg-orange-300 rounded-full animate-pulse" />
            <span className="text-orange-300 text-sm font-semibold">
              OEM-style Portfolio Projects
            </span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-bold text-center mb-3">
            Projects You’ll <span className="text-blue-400">Build</span>
          </h2>
          <p className="text-slate-300 text-center text-base sm:text-lg max-w-2xl mx-auto">
            CAD model + real in-car context. Tap any card to flip.
          </p>
        </div>

        {/* ✅ sizing + spacing same feel as other sections */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {projects.map((p, idx) => (
            <ProjectFlipCard key={p.no} project={p} index={idx} />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(14px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes shine {
          0% { transform: translateX(-70%) skewX(-12deg); opacity: 0; }
          15% { opacity: 1; }
          60% { opacity: 1; }
          100% { transform: translateX(160%) skewX(-12deg); opacity: 0; }
        }
        .shine-strip {
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent);
          transform: translateX(-70%) skewX(-12deg);
          opacity: 0;
        }
        /* only animate on hover-capable devices */
        @media (hover: hover) and (pointer: fine) {
          button:hover .shine-strip {
            opacity: 1;
            animation: shine 1.6s ease-in-out infinite;
          }
        }
      `}</style>
    </section>
  );
}