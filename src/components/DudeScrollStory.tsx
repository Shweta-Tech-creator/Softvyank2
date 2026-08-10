"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Compass, Target, ShieldCheck, Award } from "lucide-react";
import Button from "@/components/Button";

export default function DudeScrollStory() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState(0);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!pageRef.current) return;
      const rect = pageRef.current.getBoundingClientRect();
      const totalScroll = pageRef.current.offsetHeight - window.innerHeight;
      if (totalScroll <= 0) return;

      const currentScroll = Math.max(0, -rect.top);
      const progress = Math.min(1, Math.max(0, currentScroll / totalScroll));
      setScrollProgress(progress);

      const sectionIdx = Math.min(3, Math.floor(progress * 4));
      setActiveSection(sectionIdx);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ── Calculate Walk Cycle Trigonometric Angles based on scroll ──
  const cycleCount = scrollProgress * 28;
  const leg1Angle = Math.sin(cycleCount * Math.PI) * 22;
  const leg2Angle = -leg1Angle;
  
  const legBottom1Angle = Math.max(0, Math.sin(cycleCount * Math.PI + 0.5) * 40);
  const legBottom2Angle = Math.max(0, Math.sin(cycleCount * Math.PI + Math.PI + 0.5) * 40);

  const arm1Angle = -leg1Angle * 0.7;
  const arm2Angle = leg1Angle * 0.7;

  const armBottom1Angle = Math.sin(cycleCount * Math.PI) * 15;
  const armBottom2Angle = -armBottom1Angle;

  const headAngle = Math.sin(cycleCount * Math.PI * 2) * 5;
  const bodyY = -Math.abs(Math.sin(cycleCount * Math.PI * 2)) * 10;

  const sections = [
    {
      id: "section-1",
      tag: "ORIGIN & VISION",
      title: "Dude & Scroll: Our Engineering Walk",
      bg: "linear-gradient(135deg, #3A3A3A 0%, #1A1A1A 100%)",
      accent: "#FF7625",
      content: (
        <div className="space-y-6 max-w-2xl mx-auto text-center text-white">
          <p className="text-base md:text-xl font-inter leading-relaxed text-orange-100">
            Softvyank was founded in 2016 by a squad of systems architects who noticed enterprise tools were powerful but bloated, slow, and hard to navigate.
          </p>
          <div className="pt-4 flex flex-col items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#FF7625]">
              Scroll down to walk through our 10-Year Story
            </span>
            <span className="text-3xl text-[#FF7625] animate-bounce">↓</span>
          </div>
        </div>
      ),
    },
    {
      id: "section-2",
      tag: "OUR ARCHITECTURE",
      title: "What's our Core Philosophy?",
      bg: "linear-gradient(135deg, #003554 0%, #1A1A1A 100%)",
      accent: "#FF9A5C",
      content: (
        <div className="space-y-6 max-w-2xl mx-auto text-center text-white">
          <p className="text-base md:text-xl font-inter leading-relaxed text-slate-200">
            We build with modular microservices, serverless edge routing, and strict TypeScript compile-time validation — eliminating technical debt before launch.
          </p>
          <div className="grid grid-cols-2 gap-4 pt-2 text-left">
            <div className="p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md">
              <span className="text-xs font-mono text-[#FF7625] font-bold block">100% Type-Safe</span>
              <span className="text-xs text-slate-300">Strict TypeScript & ESLint validation</span>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md">
              <span className="text-xs font-mono text-purple-300 font-bold block">Sub-15ms Latency</span>
              <span className="text-xs text-slate-300">Multi-region edge CDN routing</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "section-3",
      tag: "RADICAL TRANSPARENCY",
      title: "So How Do We Work With Clients?",
      bg: "linear-gradient(135deg, #1A1A1A 0%, #3A3A3A 100%)",
      accent: "#8B5CF6",
      content: (
        <div className="space-y-6 max-w-2xl mx-auto text-center text-white">
          <p className="text-base md:text-xl font-inter leading-relaxed text-slate-200">
            We work in joint communication channels, provide weekly design reviews, and give clients direct access to GitHub code bases from sprint one. No gatekeeping.
          </p>
          <div className="p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md text-xs font-mono text-orange-200">
            git push origin main --tags=verified-sprint-release
          </div>
        </div>
      ),
    },
    {
      id: "section-4",
      tag: "GLOBAL IMPACT",
      title: "Ready to Build Next-Gen Tech?",
      bg: "linear-gradient(135deg, #3A3A3A 0%, #1A1A1A 100%)",
      accent: "#10B981",
      content: (
        <div className="space-y-6 max-w-2xl mx-auto text-center text-white">
          <p className="text-base md:text-xl font-inter leading-relaxed text-slate-200">
            Partner with senior systems architects based across New York, London, and Munich to scale your digital infrastructure.
          </p>
          <div className="pt-4 flex justify-center">
            <Button href="/contact" variant="primary" showArrow={true}>
              Consult an Architect
            </Button>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div ref={pageRef} className="relative h-[320vh] w-full">
      {/* ── Fixed Sticky Presentation Viewport ───────────────────── */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex flex-col justify-between">
        
        {/* Section Dynamic Background & Content Card */}
        <div
          className="absolute inset-0 transition-all duration-700 flex items-center justify-center p-6 md:p-12"
          style={{ background: sections[activeSection].bg }}
        >
          {/* Ambient Glow Blob */}
          <div
            className="absolute w-96 h-96 rounded-full blur-[140px] pointer-events-none transition-all duration-700"
            style={{ background: `${sections[activeSection].accent}30` }}
          />

          {/* Center Content Section */}
          <div className="relative z-10 max-w-3xl w-full text-center space-y-6 p-8 md:p-12 rounded-3xl bg-white/5 border border-white/15 backdrop-blur-xl shadow-2xl">
            <span
              className="text-xs font-bold font-mono px-4 py-1.5 rounded-full uppercase tracking-widest inline-block shadow-sm"
              style={{
                color: sections[activeSection].accent,
                background: `${sections[activeSection].accent}20`,
                border: `1px solid ${sections[activeSection].accent}40`,
              }}
            >
              {sections[activeSection].tag}
            </span>

            <h2 className="text-3xl md:text-5xl font-extrabold font-poppins text-white leading-tight">
              {sections[activeSection].title}
            </h2>

            {sections[activeSection].content}
          </div>
        </div>

        {/* ── Fixed Animated SVG Dude (Walking Character on Left) ───── */}
        <div className="fixed bottom-6 left-6 md:left-12 z-50 pointer-events-none flex flex-col items-center">
          
          {/* Speech Bubble Progress Pill */}
          <div className="mb-2 px-3 py-1 rounded-full bg-[#3A3A3A] border border-[#FF7625]/50 text-[10px] font-mono font-bold text-[#FF7625] shadow-lg flex items-center gap-1.5 animate-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF7625]" />
            <span>Walking... Step {Math.round(scrollProgress * 100)}%</span>
          </div>

          {/* SVG Dude Character with Dynamic Transform Joints */}
          <svg viewBox="0 -10 315 350" className="w-32 h-36 md:w-44 md:h-48 drop-shadow-2xl">
            <g
              className="dude"
              stroke="#FF7625"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              style={{ transform: `translateY(${bodyY}px)` }}
            >
              {/* Back Leg */}
              <g
                className="leg"
                style={{
                  transformOrigin: "177px 145px",
                  transform: `rotate(${leg1Angle}deg)`,
                }}
              >
                <path
                  className="leg-bottom"
                  style={{
                    transformOrigin: "171px 220px",
                    transform: `rotate(${legBottom1Angle}deg)`,
                  }}
                  d="M182,317l-10.4-2.8c-2.7-0.7-4.5-3.2-4.4-6c1.7-13,3-27,3.7-42.1c0.8-16.5,0.7-32,0.1-46.1"
                />
                <path d="M171,220l6-60" />
              </g>

              {/* Front Leg */}
              <g
                className="leg"
                style={{
                  transformOrigin: "177px 145px",
                  transform: `rotate(${leg2Angle}deg)`,
                }}
              >
                <path
                  className="leg-bottom"
                  style={{
                    transformOrigin: "171px 220px",
                    transform: `rotate(${legBottom2Angle}deg)`,
                  }}
                  d="M182,317l-10.2-2.7c-2.8-0.8-4.7-3.4-4.6-6.3c-0.8-13.9-1-29.2-0.2-45.8c0.7-15.2,2.1-29.4,4-42.2"
                />
                <path d="M171,222c0.3-10,4.3-42,5.3-48" />
              </g>

              {/* Back Arm */}
              <g
                className="arm"
                style={{
                  transformOrigin: "180px 58px",
                  transform: `rotate(${arm1Angle}deg)`,
                }}
              >
                <path d="M175,75c-0.6,8.7-0.6,18.9,0.8,30.1c0.6,4.6,1.3,8.9,2.2,12.9" />
                <path
                  className="arm-bottom"
                  style={{
                    transformOrigin: "178px 118px",
                    transform: `rotate(${armBottom1Angle}deg)`,
                  }}
                  d="M186,175c-0.2-3.1-0.4-6.2-0.7-9.3c-1.5-16.9-4.1-32.9-7.3-47.7"
                />
              </g>

              {/* Front Arm */}
              <g
                className="arm"
                style={{
                  transformOrigin: "180px 58px",
                  transform: `rotate(${arm2Angle}deg)`,
                }}
              >
                <path d="M178.8,82.2c-1.9,13.1-1.8,25.2-0.8,35.8" />
                <path
                  className="arm-bottom"
                  style={{
                    transformOrigin: "178px 118px",
                    transform: `rotate(${armBottom2Angle}deg)`,
                  }}
                  d="M186,175c-2.4-7.6-4.7-16.8-6.3-27.2c-1.6-11.3-2-21.3-1.7-29.8"
                />
              </g>

              {/* Head */}
              <path
                className="head"
                style={{
                  transformOrigin: "180px 45px",
                  transform: `rotate(${headAngle}deg)`,
                }}
                d="M195,14.8c-10.8-5.7-23.9,1.3-28.2,12.4c-4.9,13,6.3,28.4,17.8,29.1c13.2,0.8,22.2-16.1,19.5-26.7c-1.6-6.5-5.2-7.1-5.2-7.1"
              />
            </g>
          </svg>
        </div>

        {/* Bottom Section Progress Navigation Dots */}
        <div className="fixed bottom-6 right-6 md:right-12 z-50 flex items-center space-x-2 bg-[#3A3A3A]/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 shadow-lg">
          {sections.map((sec, idx) => (
            <div
              key={sec.id}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === activeSection ? "w-7 bg-[#FF7625]" : "w-2.5 bg-slate-500"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
