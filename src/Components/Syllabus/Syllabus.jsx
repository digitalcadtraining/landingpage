import React, { useMemo, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function SyllabusTabs50() {
  const [activeTab, setActiveTab] = useState("s01_10");
  const [openTab, setOpenTab] = useState(null);

  const tabsHeaderRef = useRef(null);
  const contentRef = useRef(null);

  const sessions = useMemo(
    () => [
      { no: "01", title: "CATIA SURFACING", category: "Surfacing Training", trainer: "Mr. Balkrishna Dhuri" },
      { no: "02", title: "CATIA SURFACING", category: "Surfacing Training", trainer: "Mr. Balkrishna Dhuri" },
      { no: "03", title: "CATIA SURFACING", category: "Surfacing Training", trainer: "Mr. Balkrishna Dhuri" },
      { no: "04", title: "CATIA SURFACING", category: "Surfacing Training", trainer: "Mr. Balkrishna Dhuri" },
      { no: "05", title: "CATIA SURFACING", category: "Surfacing Training", trainer: "Mr. Balkrishna Dhuri" },
      { no: "06", title: "Automotive Development Process", category: "Theory", trainer: "Mr. Balkrishna Dhuri" },
      { no: "07", title: "Benchmarking & Plastic Product Design", category: "Theory", trainer: "Mr. Balkrishna Dhuri" },
      { no: "08", title: "Injection Mould & Draft Analysis", category: "Theory + Design", trainer: "Mr. Balkrishna Dhuri" },
      { no: "09", title: "Tooling Direction Methods", category: "Theory + Design", trainer: "Mr. Balkrishna Dhuri" },
      { no: "10", title: "Class A Surface Analysis", category: "Theory + Design", trainer: "Mr. Balkrishna Dhuri" },

      { no: "11", title: "Tree Structure & Close Body", category: "Design", trainer: "Mr. Balkrishna Dhuri" },
      { no: "12", title: "Map Pocket Close Body", category: "Design", trainer: "Mr. Balkrishna Dhuri" },
      { no: "13", title: "Mastersection Based Close Body", category: "Design", trainer: "Mr. Balkrishna Dhuri" },
      { no: "14", title: "Seat Recliner Cover", category: "Design", trainer: "Mr. Balkrishna Dhuri" },
      { no: "15", title: "Fuse Box Cover", category: "Design", trainer: "Mr. Balkrishna Dhuri" },
      { no: "16", title: "Front Bumper Close Body", category: "Design", trainer: "Mr. Balkrishna Dhuri" },
      { no: "17", title: "Front Bumper – Part 2", category: "Design", trainer: "Mr. Balkrishna Dhuri" },
      { no: "18", title: "Slider, Lifter & Undercuts", category: "Theory", trainer: "Mr. Balkrishna Dhuri" },
      { no: "19", title: "B-Side Features Introduction", category: "Theory", trainer: "Mr. Balkrishna Dhuri" },
      { no: "20", title: "Snap Design", category: "Theory + Design", trainer: "Mr. Balkrishna Dhuri" },

      { no: "21", title: "Locator Design", category: "Theory + Design", trainer: "Mr. Balkrishna Dhuri" },
      { no: "22", title: "Dog House Design", category: "Theory + Design", trainer: "Mr. Balkrishna Dhuri" },
      { no: "23", title: "Clip Tower Design", category: "Theory + Design", trainer: "Mr. Balkrishna Dhuri" },
      { no: "24", title: "Weld & Screw Boss", category: "Theory + Design", trainer: "Mr. Balkrishna Dhuri" },
      { no: "25", title: "Ribs Design", category: "Theory + Design", trainer: "Mr. Balkrishna Dhuri" },
      { no: "26", title: "Powercopy", category: "Design", trainer: "Mr. Balkrishna Dhuri" },
      { no: "27", title: "RPS & Locating Strategy", category: "Theory + Design", trainer: "Mr. Balkrishna Dhuri" },
      { no: "28", title: "Gap & Flush", category: "Design", trainer: "Mr. Balkrishna Dhuri" },
      { no: "29", title: "Mastersection Exercise 01", category: "Design Exercise", trainer: "Mr. Balkrishna Dhuri" },
      { no: "30", title: "Mastersection EX. 02", category: "Design Exercise", trainer: "Mr. Balkrishna Dhuri" },

      { no: "31", title: "Mastersection EX. 03", category: "Design Exercise", trainer: "Mr. Balkrishna Dhuri" },
      { no: "32", title: "Mastersection EX. 04", category: "Design Exercise", trainer: "Mr. Balkrishna Dhuri" },
      { no: "33", title: "Mastersection EX. 05", category: "Design Exercise", trainer: "Mr. Balkrishna Dhuri" },
      { no: "34", title: "Mastersection EX. 06", category: "Design Exercise", trainer: "Mr. Balkrishna Dhuri" },
      { no: "35", title: "Mastersection Variable Thickness", category: "Design Exercise", trainer: "Mr. Balkrishna Dhuri" },
      { no: "36", title: "Remastering Boolean", category: "Design Exercise", trainer: "Mr. Balkrishna Dhuri" },
      { no: "37", title: "Remastering Surfacing", category: "Design Exercise", trainer: "Mr. Balkrishna Dhuri" },
      { no: "38", title: "Style Replacement Methods", category: "Design", trainer: "Mr. Balkrishna Dhuri" },
      { no: "39", title: "GD and T", category: "Theory", trainer: "Mr. Balkrishna Dhuri" },
      { no: "40", title: "Plastic Defects", category: "Theory", trainer: "Mr. Balkrishna Dhuri" },

      { no: "41", title: "Plastic Materials", category: "Theory", trainer: "Mr. Balkrishna Dhuri" },
      { no: "42", title: "DMU Analysis and Report Creation", category: "Analysis", trainer: "Mr. Balkrishna Dhuri" },
      { no: "43", title: "Resume Building and Mock Interview", category: "Career", trainer: "Mr. Balkrishna Dhuri" },
      { no: "44", title: "Mock Interview Session 01", category: "Career", trainer: "Mr. Balkrishna Dhuri" },
      { no: "45", title: "Mock Interview Session 02", category: "Career", trainer: "Mr. Balkrishna Dhuri" },
      { no: "46", title: "Shut off and Graining", category: "Theory", trainer: "Mr. Balkrishna Dhuri" },
      { no: "47", title: "2D Drawing creation", category: "Design", trainer: "Mr. Balkrishna Dhuri" },
      { no: "48", title: "Features Remastering", category: "Design", trainer: "Mr. Balkrishna Dhuri" },
      { no: "49", title: "Mold Flow analysis Report reading", category: "Theory", trainer: "Mr. Balkrishna Dhuri" },
      { no: "50", title: "Toolroom mold design review", category: "Theory", trainer: "Mr. Balkrishna Dhuri" },
    ],
    []
  );

  const groups = useMemo(
    () => [
      { key: "s01_10", label: "Sessions 01–10", short: "01–10", from: 0, to: 10 },
      { key: "s11_20", label: "Sessions 11–20", short: "11–20", from: 10, to: 20 },
      { key: "s21_30", label: "Sessions 21–30", short: "21–30", from: 20, to: 30 },
      { key: "s31_40", label: "Sessions 31–40", short: "31–40", from: 30, to: 40 },
      { key: "s41_50", label: "Sessions 41–50", short: "41–50", from: 40, to: 50 },
    ],
    []
  );

  const activeIndex = groups.findIndex((g) => g.key === activeTab);
  const currentGroup = groups[activeIndex] || groups[0];
  const items = sessions.slice(currentGroup.from, currentGroup.to);
  const isOpen = openTab === activeTab;

  const goToTab = (tabKey, shouldOpen = false) => {
    setActiveTab(tabKey);
    setOpenTab(shouldOpen ? tabKey : null);

    requestAnimationFrame(() => {
      setTimeout(() => {
        tabsHeaderRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 80);
    });
  };

  const handleToggle = () => {
    if (isOpen) {
      setOpenTab(null);

      setTimeout(() => {
        tabsHeaderRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 250);
    } else {
      setOpenTab(activeTab);

      setTimeout(() => {
        contentRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 250);
    }
  };

  const goPrev = () => {
    if (activeIndex > 0) {
      goToTab(groups[activeIndex - 1].key, true);
    }
  };

  const goNext = () => {
    if (activeIndex < groups.length - 1) {
      goToTab(groups[activeIndex + 1].key, true);
    }
  };

  return (
    <section id="syllabus" className="px-4 sm:px-6 py-16 sm:py-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-4xl font-bold text-center mb-3">
          Complete <span className="text-blue-400">Training Syllabus</span>
        </h2>

        <p className="text-slate-300 text-center mb-10 text-base sm:text-lg">
          120 days structured learning + industry workflow
        </p>

        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden">
          <div
            ref={tabsHeaderRef}
            className="border-b border-white/10 p-3 sm:p-4 bg-white/5"
          >
            <div className="hidden sm:flex gap-2 overflow-x-auto">
              {groups.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => goToTab(tab.key, false)}
                  className={`flex-1 min-w-[160px] px-5 py-3 rounded-xl font-semibold transition-all whitespace-nowrap border ${
                    activeTab === tab.key
                      ? "bg-blue-500/20 text-blue-400 border-blue-400/40"
                      : "text-slate-300 border-white/10 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 sm:hidden">
              {groups.map((tab, index) => (
                <button
                  key={tab.key}
                  onClick={() => goToTab(tab.key, false)}
                  className={`px-3 py-3 rounded-xl text-sm font-semibold transition-all border ${
                    activeTab === tab.key
                      ? "bg-blue-500/20 text-blue-400 border-blue-400/40"
                      : "text-slate-300 border-white/10 hover:text-white hover:bg-white/5"
                  } ${index === groups.length - 1 ? "col-span-2" : ""}`}
                >
                  Sessions {tab.short}
                </button>
              ))}
            </div>

            <p className="sm:hidden text-xs text-slate-400 text-center mt-3">
              Tap any session range to view more syllabus topics
            </p>
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <p className="font-semibold text-white text-lg">
                  View session list ({currentGroup.label})
                </p>
                <p className="text-sm text-slate-300">
                  80+ Hours Sessions • 120 Days Program • OEM workflow
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleToggle}
                  className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold border transition-all ${
                    isOpen
                      ? "bg-white/10 border-white/20 text-white hover:bg-white/15"
                      : "bg-blue-500/20 border-blue-400/30 text-blue-300 hover:bg-blue-500/25"
                  }`}
                >
                  {isOpen ? (
                    <>
                      Minimize <ChevronUp className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      Click Here For Syllabus <ChevronDown className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>

            <div
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
                isOpen ? "max-h-[4000px] opacity-100 mt-6" : "max-h-0 opacity-0 mt-0"
              }`}
            >
              <div ref={contentRef} className="space-y-3">
                {items.map((s) => (
                  <div
                    key={s.no}
                    className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm text-slate-300">
                          <span className="font-semibold text-white">
                            Session {s.no}
                          </span>
                        </p>
                        <p className="mt-1 font-semibold text-white text-base sm:text-lg">
                          {s.title}
                        </p>
                        <p className="mt-1 text-sm text-slate-300">
                          Trainer: {s.trainer}
                        </p>
                      </div>

                      <span className="shrink-0 self-start text-xs bg-blue-500/20 text-blue-300 border border-blue-400/25 px-3 py-1 rounded-full font-semibold">
                        {s.category}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
                <button
                  onClick={goPrev}
                  disabled={activeIndex === 0}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-white/15 bg-white/5 text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-white/10 transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous Tab
                </button>

                <button
                  onClick={handleToggle}
                  className="w-full sm:w-auto px-5 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl font-semibold text-white transition-all"
                >
                  Minimize syllabus
                </button>

                <button
                  onClick={goNext}
                  disabled={activeIndex === groups.length - 1}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-blue-400/25 bg-blue-500/15 text-blue-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-blue-500/25 transition-all"
                >
                  Next Tab
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {!isOpen && (
              <div className="mt-5 text-sm text-slate-400 border-t border-white/10 pt-4 text-center sm:text-left">
                Syllabus minimized. Tap any tab above to check the next syllabus topics.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}