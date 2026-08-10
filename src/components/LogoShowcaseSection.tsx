"use client";

import React, { useState } from "react";
import SoftvyankLogo from "./SoftvyankLogo";
import SoftvyankIntro from "./SoftvyankIntro";
import { Play, Sparkles, RefreshCw, Layers } from "lucide-react";

export default function LogoShowcaseSection() {
  const [animateTrigger, setAnimateTrigger] = useState(0);
  const [showFullIntro, setShowFullIntro] = useState(false);

  const handleRunAnimation = () => {
    setAnimateTrigger((prev) => prev + 1);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 via-white to-slate-50 relative overflow-hidden border-y border-slate-100">
      {/* Optional full intro trigger */}
      {showFullIntro && (
        <SoftvyankIntro
          forceShow={true}
          onClose={() => setShowFullIntro(false)}
        />
      )}

      {/* Decorative background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:36px_36px]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-700 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-cyan-500" />
            <span>Brand Identity System</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-charcoal tracking-tight font-poppins">
            The Interactive <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">Softvyank</span> Logo
          </h2>
          <p className="text-base md:text-lg text-muted-text font-inter leading-relaxed">
            Experience our dynamic vector logo system. Features isometric 3D geometry, gradient stroke-dash animation, and seamless light/dark mode adaptability.
          </p>
        </div>

        {/* Logo Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
          {/* Card 1: Color Variant (Light Canvas) */}
          <div className="bg-white rounded-3xl p-8 lg:p-10 border border-slate-200/80 shadow-xl shadow-slate-200/50 flex flex-col justify-between items-center text-center relative overflow-hidden group hover:border-cyan-400 transition-all duration-300">
            <div className="w-full flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
              <span className="text-xs font-bold tracking-widest text-slate-400 uppercase">
                Color Logo System
              </span>
              <span className="px-3 py-1 bg-cyan-50 text-cyan-600 rounded-full text-xs font-semibold">
                Gradient Cyan
              </span>
            </div>

            {/* Logo Preview */}
            <div className="my-10 w-full flex items-center justify-center p-6 bg-slate-50/50 rounded-2xl border border-slate-100 min-h-[160px]">
              <SoftvyankLogo
                variant="color"
                className="w-full max-w-[420px] h-auto"
                animateTrigger={animateTrigger}
              />
            </div>

            <div className="w-full space-y-4">
              <p className="text-xs text-muted-text font-inter">
                Hover over the logo or click <strong className="text-cyan-600">Run Again</strong> to trigger stroke vector assembly.
              </p>

              {/* Codepen style Run button */}
              <button
                onClick={handleRunAnimation}
                className="Run inline-flex items-center justify-center px-6 py-2.5 text-xs font-bold tracking-widest text-[#FF7625] uppercase border-2 border-[#FF7625] rounded-md transition-all duration-300 hover:bg-[#FF7625] hover:text-white group/btn shadow-sm"
                id="Run"
              >
                <RefreshCw className="w-3.5 h-3.5 mr-2 transition-transform group-hover/btn:rotate-180" />
                Run Again
              </button>
            </div>
          </div>

          {/* Card 2: Mono Variant (DarkBG Canvas) */}
          <div className="DarkBG rounded-3xl p-8 lg:p-10 border border-cyan-400/30 shadow-2xl flex flex-col justify-between items-center text-center relative overflow-hidden group transition-all duration-300" style={{ backgroundColor: '#3A3A3A' }}>
            <div className="w-full flex items-center justify-between mb-8 pb-4 border-b border-cyan-900/50">
              <span className="text-xs font-bold tracking-widest text-cyan-400 uppercase">
                Dark BG (#3A3A3A)
              </span>
              <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-semibold">
                Monochrome White
              </span>
            </div>

            {/* Logo Preview */}
            <div className="my-10 w-full flex items-center justify-center p-6 bg-slate-900/40 rounded-2xl border border-cyan-500/20 min-h-[160px]">
              <SoftvyankLogo
                variant="mono"
                className="w-full max-w-[420px] h-auto"
                animateTrigger={animateTrigger}
              />
            </div>

            <div className="w-full space-y-4">
              <p className="text-xs text-cyan-200/70 font-inter">
                Full-screen 5s intro stroke drawing plays on load or on demand.
              </p>

              <button
                onClick={() => setShowFullIntro(true)}
                className="inline-flex items-center justify-center px-6 py-2.5 text-xs font-bold tracking-widest text-white uppercase bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 rounded-md transition-all duration-300 shadow-lg shadow-cyan-500/30 group/btn"
              >
                <Play className="w-3.5 h-3.5 mr-2 fill-current" />
                Replay 5s Intro Animation
              </button>
            </div>
          </div>
        </div>

        {/* Feature Highlights */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white rounded-2xl border border-slate-200/60 shadow-sm flex items-start space-x-4">
            <div className="p-3 bg-cyan-50 rounded-xl text-cyan-600">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-charcoal font-poppins text-base mb-1">
                3D Ribbon Geometry
              </h3>
              <p className="text-xs text-muted-text font-inter leading-relaxed">
                Precision isometric chevrons crafted with SVG paths, linear gradient shadows, and cyan accents.
              </p>
            </div>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-slate-200/60 shadow-sm flex items-start space-x-4">
            <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-charcoal font-poppins text-base mb-1">
                Stroke & Fill Keyframes
              </h3>
              <p className="text-xs text-muted-text font-inter leading-relaxed">
                Custom CSS stroke-dashoffset animation routines drawing letter outlines before revealing vibrant fills.
              </p>
            </div>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-slate-200/60 shadow-sm flex items-start space-x-4">
            <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-charcoal font-poppins text-base mb-1">
                5s Opening Curtain
              </h3>
              <p className="text-xs text-muted-text font-inter leading-relaxed">
                Full-screen dark navy intro screen (`#3A3A3A`) that smoothly unlocks the homepage upon completion.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
