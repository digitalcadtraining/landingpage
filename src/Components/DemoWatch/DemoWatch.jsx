import React from "react";
import { PlayCircle, Youtube, ExternalLink, Sparkles } from "lucide-react";

export default function DemoWatchSection({
  youtubeUrl = "https://youtu.be/lZvMY6fmy3Y?si=16WckSNCuXagNflx",
  thumbnail = "https://img.youtube.com/vi/hdWHZA1J_Ts/maxresdefault.jpg",
}) {
  return (
    <section className="relative px-4 sm:px-6 py-16 sm:py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-purple-600/10" />
      <div className="absolute top-10 left-8 w-56 sm:w-72 h-56 sm:h-72 bg-blue-500/15 rounded-full blur-3xl animate-float" />
      <div
        className="absolute bottom-0 right-8 w-64 sm:w-80 h-64 sm:h-80 bg-cyan-500/15 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "1.2s" }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/15 border border-red-400/25 rounded-full mb-4">
            <Youtube className="w-4 h-4 text-red-400" />
            <span className="text-red-300 text-sm font-semibold">
              Watch Real Demo Before You Decide
            </span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-bold mb-3">
            See How We Teach in{" "}
            <span className="text-blue-400">Real Training Sessions</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            Before joining the full program, watch our demo and understand the
            teaching style, project approach, and industry-level explanation.
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
          <div className="grid lg:grid-cols-[1.3fr_0.7fr]">
            {/* Thumbnail area */}
            <div className="p-4 sm:p-5 lg:p-6">
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block rounded-2xl overflow-hidden border border-white/10 bg-black/30"
              >
                <div className="aspect-video w-full relative">
                  <img
                    src={thumbnail}
                    alt="Watch demo video"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://img.youtube.com/vi/hdWHZA1J_Ts/hqdefault.jpg";
                    }}
                  />

                  <div className="absolute inset-0 bg-black/35 group-hover:bg-black/25 transition-all" />

                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-red-600/90 flex items-center justify-center shadow-2xl shadow-red-500/30 group-hover:scale-110 transition-transform">
                      <PlayCircle className="w-10 h-10 sm:w-12 sm:h-12 text-white fill-white/0" />
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <div className="px-3 py-1.5 rounded-full bg-black/55 border border-white/10 text-white text-xs sm:text-sm font-semibold">
                      Click to watch on YouTube
                    </div>
                    <div className="px-3 py-1.5 rounded-full bg-red-600 text-white text-xs sm:text-sm font-semibold">
                      DEMO VIDEO
                    </div>
                  </div>
                </div>
              </a>
            </div>

            {/* Right content */}
            <div className="p-6 sm:p-7 lg:p-8 border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col justify-center">
              <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center mb-5 shadow-lg shadow-red-500/20">
                <PlayCircle className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-xl sm:text-2xl font-bold mb-3">
                Why watch this demo?
              </h3>

              <div className="space-y-3 text-slate-300">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                  <p>Understand our real teaching approach before enrollment</p>
                </div>
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                  <p>See how automotive plastic product design is explained practically</p>
                </div>
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                  <p>Get confidence that this program is right for your career upgrade</p>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row lg:flex-col gap-3">
                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-red-500 to-red-600 rounded-xl font-semibold text-white shadow-lg shadow-red-500/20 button-hover"
                >
                  <Youtube className="w-5 h-5" />
                  Watch on YouTube
                </a>

                <a
                  href="#webinar-offer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl font-semibold text-white transition-all"
                >
                  Continue to Offer
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <p className="mt-4 text-xs text-slate-400">
                Demo opens directly in YouTube for smooth playback.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}