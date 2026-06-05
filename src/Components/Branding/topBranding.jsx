import React from "react";

export default function TopBranding() {
  return (
    <div className="fixed top-4 left-4 z-50">
      <div className="flex items-center gap-4 bg-slate-900/70 backdrop-blur-md border border-white/10 rounded-2xl px-4 py-3 shadow-xl">
        
        {/* Logo */}
        <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center overflow-hidden shadow-md">
          <img
            src={`${import.meta.env.BASE_URL}images/logo.png`}
            alt="Digital CAD Training"
            className="w-full h-full object-contain p-1"
          />
        </div>

        {/* Text Section */}
        <div className="flex flex-col">
          <h1 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-tight">
            Digital CAD Training
          </h1>

          <div className="mt-1 inline-block bg-red-600 text-white text-xs sm:text-sm font-semibold px-3 py-1 rounded-md tracking-wide">
            CADPOINT AUTHORIZED TRAINING CENTRE
          </div>
        </div>
      </div>
    </div>
  );
}