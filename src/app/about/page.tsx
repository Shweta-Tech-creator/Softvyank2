"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Code2, Globe, ShieldCheck, Users, Lightbulb, Rocket } from "lucide-react";

const STEPS = 7;

const steps = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&auto=format&fit=crop&q=80",
    imgScale: 1.3,
  },
  {
    id: 2,
    tag: "EST. 2016",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&auto=format&fit=crop&q=80",
    imgScale: 1.15,
    heading: "Where It All Began",
    subheading: "FOUNDING STORY",
    body: "In 2016, a small group of systems architects and visual designers noticed a recurring problem across the enterprise software landscape — powerful tools, but bloated, slow, and painful to use.",
    detail: "We quit our jobs at Fortune 500 software companies and set out to build a different kind of agency. One that treated every line of code as a product decision. One where engineering discipline and design excellence weren't in conflict — they were the same thing.",
    meta: [
      { label: "Founded", value: "2016" },
      { label: "Headquarters", value: "New York, USA" },
      { label: "Initial Team", value: "4 Architects" },
    ],
  },
  {
    id: 3,
    tag: "ENGINEERING PHILOSOPHY",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1920&auto=format&fit=crop&q=80",
    imgScale: 1.08,
    heading: "Zero Bloat. Zero Compromise.",
    subheading: "HOW WE BUILD",
    body: "We reject legacy monolithic patterns. Every system we architect is composed of modular, independently deployable microservices with serverless edge routing and strict TypeScript compile-time validation.",
    detail: "Every commit passes 90%+ unit test coverage, automated ESLint validation, and SAST vulnerability scanning before it ever reaches a staging environment. We don't ship tech debt. We eliminate it.",
    meta: [
      { label: "Test Coverage", value: "90%+" },
      { label: "Avg. API Latency", value: "<15ms" },
      { label: "Uptime SLA", value: "99.99%" },
    ],
  },
  {
    id: 4,
    tag: "RADICAL TRANSPARENCY",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1920&auto=format&fit=crop&q=80",
    imgScale: 1.0,
    heading: "No Black Boxes. Ever.",
    subheading: "CLIENT PARTNERSHIP MODEL",
    body: "From sprint one, clients receive direct access to our private GitHub repositories, shared Figma design files, and dedicated Slack engineering channels. No status-report theatre. No account manager layer.",
    detail: "We operate in open-book development cycles with weekly design reviews, bi-weekly architecture walkthroughs, and monthly retrospectives. When you partner with Softvyank, you always know exactly what's being built, why it was designed that way, and when it ships.",
    meta: [
      { label: "Communication", value: "Direct Slack Access" },
      { label: "Code Access", value: "Live GitHub Repo" },
      { label: "Reviews", value: "Weekly Design Calls" },
    ],
  },
  {
    id: 5,
    tag: "TECHNOLOGY STACK",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&auto=format&fit=crop&q=80",
    imgScale: 0.97,
    heading: "Built on the Sharpest Stack in the Industry.",
    subheading: "WHAT WE USE",
    body: "Our engineering standard is uncompromising: Next.js 16 for server-first rendering, TypeScript strict mode across all layers, AWS multi-region infrastructure, and FastAPI + Python for high-performance AI microservices.",
    detail: "We don't chase trends — we pick battle-tested tools that give our clients the fastest possible time-to-market, the lowest operational overhead, and the most maintainable codebase five years after launch.",
    meta: [
      { label: "Frontend", value: "Next.js 16 + TypeScript" },
      { label: "Backend", value: "FastAPI + Node.js" },
      { label: "Cloud", value: "AWS / GCP Multi-Region" },
    ],
  },
  {
    id: 6,
    tag: "GLOBAL CAPACITY",
    image: "https://images.unsplash.com/photo-1477281765962-ef34e8bb0967?w=1920&auto=format&fit=crop&q=80",
    imgScale: 0.93,
    heading: "Engineering Without Borders.",
    subheading: "OUR GLOBAL TEAM",
    body: "Softvyank operates with distributed squads of senior architects, cloud engineers, and product designers spread across three major tech hubs — coordinated under strict SLA deliverables with zero third-party outsourcing.",
    detail: "Every team member hired by Softvyank undergoes a rigorous 12-week technical assessment. We don't use contractors or freelancers. When you engage us, you get the same senior engineers from kickoff to launch — no bait and switch.",
    meta: [
      { label: "New York", value: "Frontend & Product" },
      { label: "London", value: "Cloud & DevOps" },
      { label: "Munich", value: "AI & Data Engineering" },
    ],
  },
  {
    id: 7,
    tag: "BUILD WITH US",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1920&auto=format&fit=crop&q=80",
    imgScale: 0.88,
    heading: "Let's Build What's Next.",
    subheading: "PARTNER WITH SOFTVYANK",
    body: "Whether you're refactoring a ten-year-old monolith, launching a zero-to-one SaaS product, or scaling an existing platform to handle 10× traffic — our senior architects deliver production-grade results.",
    detail: "We take on a maximum of 6 active client engagements at any time to guarantee you always have senior attention — not junior overflow. Start with a 60-minute architecture consultation, completely free.",
    isCTA: true,
  },
];

const accentColor = "#FF7625";

export default function AboutPage() {
  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      const winTop = window.scrollY;
      const totalScrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScrollable <= 0) return;
      const progress = winTop / totalScrollable;
      const step = Math.min(STEPS, Math.floor(progress * STEPS) + 1);
      setCurrentStep(step);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const jumpTo = (stepId: number) => {
    const totalScrollable = document.documentElement.scrollHeight - window.innerHeight;
    const target = ((stepId - 1) / STEPS) * totalScrollable;
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  return (
    <div className="relative bg-[#1A1A1A] text-white select-none">
      {/* Invisible scroll height */}
      <ul className="relative z-0">
        {Array.from({ length: STEPS }).map((_, i) => (
          <li key={i} className="h-screen" />
        ))}
      </ul>

      {/* Fixed cinematic viewport */}
      <div className="fixed inset-0 w-full h-full overflow-hidden z-10">

        {/* Cross-fading background images */}
        {steps.map((step) => (
          <div
            key={step.id}
            className="absolute inset-0 w-full h-full transition-opacity duration-1000"
            style={{ opacity: currentStep === step.id ? 1 : 0 }}
          >
            <img
              src={step.image}
              alt=""
              className="w-full h-full object-cover transition-transform duration-[1500ms] ease-out"
              style={{ transform: `scale(${step.imgScale})` }}
            />
            {/* Vignette */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/95 via-[#1A1A1A]/70 to-[#1A1A1A]/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/90 via-transparent to-[#1A1A1A]/60" />
          </div>
        ))}

        {/* ── STEP 1: Opening Hero ───────────────────────────────── */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-6 transition-all duration-1000"
          style={{
            opacity: currentStep === 1 ? 1 : 0,
            transform: currentStep === 1 ? "translateY(0)" : "translateY(60px)",
            pointerEvents: currentStep === 1 ? "auto" : "none",
          }}
        >
          <div className="max-w-5xl space-y-6 sm:space-y-8">
            <span
              className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em] px-4 sm:px-5 py-2 rounded-full animate-hero-badge"
              style={{
                color: accentColor,
                background: "rgba(255, 118, 37,0.1)",
                border: "1px solid rgba(255, 118, 37,0.3)",
              }}
            >
              <Sparkles className="w-3 h-3 animate-pulse" />
              Softvyank Systems Studio · Est. 2016
            </span>

            <h1 className="text-5xl sm:text-7xl md:text-[9rem] lg:text-[10rem] font-black font-poppins text-white tracking-tighter leading-none animate-hero-title">
              ABOUT<br />
              <span style={{ WebkitTextStroke: "2px rgba(255, 118, 37,0.6)", color: "transparent" }}>
                US
              </span>
            </h1>

            <p className="text-base sm:text-xl md:text-2xl font-inter text-slate-300 max-w-2xl mx-auto font-light leading-relaxed animate-hero-sub">
              A decade of building software that enterprises actually love to use.
            </p>

            <div className="flex flex-col items-center gap-3 pt-4 sm:pt-6 animate-hero-sub">
              <span className="text-[10px] sm:text-[11px] font-mono text-[#FF7625]/70 uppercase tracking-[0.3em]">
                Scroll to reveal our story
              </span>
              <div className="flex flex-col items-center gap-1 animate-bounce">
                <div className="w-px h-8 bg-gradient-to-b from-transparent to-[#FF7625]" />
                <span className="text-xl text-[#FF7625]">↓</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── STEPS 2–6: Story Content (Left-Aligned, Split Layout) ── */}
        {steps.slice(1, 6).map((step) => {
          const isActive = currentStep === step.id;
          const isPast = currentStep > step.id;
          return (
            <div
              key={step.id}
              className="absolute inset-0 flex items-center px-8 md:px-20 lg:px-32 transition-all duration-1000"
              style={{
                opacity: isActive ? 1 : 0,
                pointerEvents: isActive ? "auto" : "none",
              }}
            >
              <div
                className="max-w-2xl space-y-7 transition-all duration-[900ms]"
                style={{
                  transform: isActive
                    ? "translateY(0) scale(1)"
                    : isPast
                    ? "translateY(-50px) scale(0.92)"
                    : "translateY(70px) scale(0.96)",
                  opacity: isActive ? 1 : 0,
                }}
              >
                {/* Tag */}
                <div className="flex items-center gap-3">
                  <div className="w-8 h-px" style={{ background: accentColor }} />
                  <span
                    className="text-[10px] font-mono font-bold uppercase tracking-[0.3em]"
                    style={{ color: accentColor }}
                  >
                    {step.subheading}
                  </span>
                </div>

                {/* Heading */}
                <h2 className="text-4xl md:text-6xl font-extrabold font-poppins text-white leading-[1.05]">
                  {step.heading}
                </h2>

                {/* Body */}
                <p className="text-base md:text-lg font-inter text-slate-300 leading-relaxed font-light">
                  {step.body}
                </p>

                {/* Detail */}
                <p className="text-sm md:text-base font-inter text-slate-400 leading-relaxed font-light border-l-2 pl-4"
                  style={{ borderColor: `${accentColor}50` }}>
                  {step.detail}
                </p>

                {/* Meta Stats */}
                {step.meta && (
                  <div className="grid grid-cols-3 gap-4 pt-2">
                    {step.meta.map((m) => (
                      <div key={m.label} className="space-y-1">
                        <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500">{m.label}</p>
                        <p className="text-sm font-bold font-poppins text-white">{m.value}</p>
                        <div className="w-6 h-0.5 rounded-full" style={{ background: accentColor }} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* ── STEP 7: CTA (Centered, Grand Closing) ──────────────── */}
        <div
          className="absolute inset-0 flex items-center justify-center px-8 md:px-20 lg:px-32 transition-all duration-1000"
          style={{
            opacity: currentStep === 7 ? 1 : 0,
            pointerEvents: currentStep === 7 ? "auto" : "none",
          }}
        >
          <div
            className="w-full max-w-5xl space-y-10 transition-all duration-[900ms]"
            style={{
              transform: currentStep === 7 ? "translateY(0) scale(1)" : "translateY(70px) scale(0.95)",
              opacity: currentStep === 7 ? 1 : 0,
            }}
          >
            {/* Top tag */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-px" style={{ background: accentColor }} />
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em]" style={{ color: accentColor }}>
                PARTNER WITH SOFTVYANK
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-5xl md:text-7xl font-black font-poppins text-white leading-none">
              Let&apos;s Build<br />
              <span style={{ color: accentColor }}>What&apos;s Next.</span>
            </h2>

            {/* Body + Detail */}
            <div className="max-w-2xl space-y-4">
              <p className="text-base md:text-lg font-inter text-slate-300 leading-relaxed font-light">
                Whether you&apos;re refactoring a ten-year-old monolith, launching a zero-to-one SaaS product, or scaling an existing platform to handle 10× traffic — our senior architects deliver production-grade results.
              </p>
              <p className="text-sm md:text-base font-inter text-slate-400 leading-relaxed border-l-2 pl-4"
                style={{ borderColor: `${accentColor}50` }}>
                We take on a maximum of 6 active client engagements at any time to guarantee you always have senior attention — not junior overflow. Start with a free 60-minute architecture consultation.
              </p>
            </div>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-2">
              {[
                { label: "Client Slots", value: "Max 6 Active" },
                { label: "Global Offices", value: "New York · London · Munich" },
                { label: "Consultation", value: "Free 60-Min Arch Call" },
                { label: "Engagements", value: "50+ Delivered" },
              ].map((m) => (
                <div key={m.label} className="space-y-1">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500">{m.label}</p>
                  <p className="text-sm font-bold font-poppins text-white leading-snug">{m.value}</p>
                  <div className="w-6 h-0.5 rounded-full" style={{ background: accentColor }} />
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 text-sm font-bold font-poppins px-8 py-4 rounded-full transition-all duration-300 shadow-2xl group"
                style={{
                  background: "linear-gradient(135deg, #FF7625, #FF9A5C)",
                  color: "#FFFFFF",
                  boxShadow: "0 0 36px rgba(255,118,37,0.45)",
                }}
              >
                Book Free Consultation
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-3 text-sm font-bold font-poppins px-8 py-4 rounded-full transition-all duration-300 border text-white hover:bg-white/10"
                style={{ borderColor: "rgba(255, 118, 37,0.4)" }}
              >
                View Our Services
              </Link>
            </div>
          </div>
        </div>



        {/* ── Top-Right Step Tracker ─────────────────────────────── */}
        <div className="fixed top-24 right-8 z-50 pointer-events-none text-right space-y-2">
          <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#FF7625]/60 block">
            {currentStep < 2 ? "Intro" : steps[currentStep - 1].subheading ?? "Story"}
          </span>
          <span className="text-[10px] font-mono text-slate-600 block">
            {currentStep} / {STEPS}
          </span>
          <div className="w-24 h-[2px] rounded-full bg-white/10 ml-auto overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{ width: `${(currentStep / STEPS) * 100}%`, background: accentColor }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
