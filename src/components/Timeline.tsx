"use client";

import React, { useState, useEffect } from "react";
import {
  Search,
  Compass,
  Cpu,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Play,
  Pause,
  Terminal,
  ShieldCheck,
  Zap,
  Activity,
  Layers,
  FileCode,
  GitBranch,
} from "lucide-react";

export default function Timeline() {
  const [activeStep, setActiveStep] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const steps = [
    {
      number: "01",
      title: "Discover & Consult",
      description: "We audit your legacy systems, document business logic, map technical API requirements, and define concrete scopes.",
      Icon: Search,
      tag: "Week 1 - 2",
      color: "#FF7625",
      deliverable: "Technical Scoping & Architecture Blueprint",
      metrics: [
        { label: "System Audit", val: "100% Completed" },
        { label: "API Mapping", val: "GraphQL / REST" },
        { label: "Scope Lock", val: "Fixed Price & Time" },
      ],
      codeSnippet: `// Phase 01: Architecture Audit Log
const systemAudit = {
  legacyBottlenecks: 0,
  targetStack: "Next.js 16 + PostgreSQL",
  securityCompliance: "SOC2 Ready",
  scopedEndpoints: 48,
};`,
    },
    {
      number: "02",
      title: "UI/UX Architecture",
      description: "We craft high-fidelity Figma prototypes, component design tokens, pixel-perfect responsive layouts, and style guides.",
      Icon: Compass,
      tag: "Week 3 - 5",
      color: "#FF9A5C",
      deliverable: "Interactive Figma Design System & Prototypes",
      metrics: [
        { label: "Figma Tokens", val: "120+ Components" },
        { label: "Accessibility", val: "WCAG 2.1 AAA" },
        { label: "User Testing", val: "98% Satisfaction" },
      ],
      codeSnippet: `// Phase 02: Design System Tokens
export const themeTokens = {
  primaryCyan: "#FF7625",
  navyBase: "#3A3A3A",
  steelGray: "#6B6B6B",
  glassBlur: "blur(16px)",
  radius: "1.5rem",
};`,
    },
    {
      number: "03",
      title: "Agile Development",
      description: "Our engineering squad builds a clean, modular, strictly-typed codebase using continuous integration and unit testing.",
      Icon: Cpu,
      tag: "Week 6 - 12",
      color: "#8B5CF6",
      deliverable: "Type-Safe Fullstack Codebase & Staging Deploy",
      metrics: [
        { label: "Sprint Speed", val: "2-Week Sprints" },
        { label: "Code Coverage", val: "94% Unit Tests" },
        { label: "Type Safety", val: "Strict TypeScript" },
      ],
      codeSnippet: `// Phase 03: Agile CI/CD Pipeline
export async function runSprintValidation() {
  await eslint.check();
  await tsc.verifyStrict();
  await jest.runCoverage({ min: 90 });
  return "Sprint Ready for Staging";
}`,
    },
    {
      number: "04",
      title: "QA & Deployment",
      description: "We perform automated security scans, speed optimizations, regression testing, and launch onto multi-region cloud servers.",
      Icon: CheckCircle2,
      tag: "Week 13+",
      color: "#10B981",
      deliverable: "Production Cloud Cluster Launch & 30-Day Hypercare",
      metrics: [
        { label: "Global Edge", val: "Sub-15ms TTFB" },
        { label: "Uptime SLA", val: "99.999% Guaranteed" },
        { label: "Security Scan", val: "Zero Vulnerabilities" },
      ],
      codeSnippet: `// Phase 04: Production Edge Release
export const productionRelease = {
  environment: "Multi-Region AWS EKS",
  cdnCaching: "Global Edge Active",
  hypercareWarranty: "30 Days Complimentary",
  status: "LIVE PRODUCTION",
};`,
    },
  ];

  // Auto-play stepper rotation
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [isAutoPlaying, steps.length]);

  const current = steps[activeStep];
  const CurrentIcon = current.Icon;

  return (
    <div className="relative space-y-12 max-w-7xl mx-auto">
      {/* ── Desktop Animated Glowing Pipeline ────────────────── */}
      <div className="hidden lg:block absolute top-[85px] left-[8%] right-[8%] h-[3px] bg-slate-200/80 -z-10 rounded-full overflow-hidden">
        {/* Animated Fill Line */}
        <div
          className="h-full bg-gradient-to-r from-[#FF7625] via-[#FF9A5C] via-[#8B5CF6] to-[#10B981] transition-all duration-700 ease-out"
          style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
        />
      </div>

      {/* ── 4 Interactive Step Cards Row ──────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step, idx) => {
          const StepIcon = step.Icon;
          const isActive = activeStep === idx;

          return (
            <div
              key={step.number}
              onMouseEnter={() => {
                setIsAutoPlaying(false);
                setActiveStep(idx);
              }}
              onMouseLeave={() => setIsAutoPlaying(true)}
              onClick={() => setActiveStep(idx)}
              className={`group relative rounded-3xl p-7 transition-all duration-500 transform cursor-pointer flex flex-col justify-between overflow-hidden ${
                isActive
                  ? "-translate-y-3 shadow-2xl scale-[1.03] bg-white"
                  : "hover:-translate-y-1.5 shadow-soft hover:shadow-xl bg-white/80"
              }`}
              style={{
                border: isActive ? `2.5px solid ${step.color}` : "1.5px solid rgba(139, 139, 139, 0.18)",
                backdropFilter: "blur(16px)",
              }}
            >
              {/* Active Pulse Glow Ring */}
              {isActive && (
                <div
                  className="absolute top-0 left-0 right-0 h-1.5 animate-pulse"
                  style={{ background: step.color }}
                />
              )}

              <div>
                {/* Header: Icon & Time Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 shadow-sm ${
                      isActive ? "scale-110 rotate-3 shadow-md" : "group-hover:scale-105"
                    }`}
                    style={{
                      background: `${step.color}18`,
                      border: `1.5px solid ${step.color}40`,
                      color: step.color,
                    }}
                  >
                    <StepIcon className={`w-6 h-6 ${isActive ? "animate-bounce" : ""}`} />
                  </div>

                  <span
                    className="text-[11px] font-bold font-mono px-3 py-1 rounded-full shadow-sm transition-all"
                    style={{
                      background: `${step.color}15`,
                      color: step.color,
                      border: `1px solid ${step.color}30`,
                    }}
                  >
                    {step.tag}
                  </span>
                </div>

                {/* Phase Number */}
                <span
                  className="text-xs font-extrabold font-mono tracking-widest uppercase block mb-1"
                  style={{ color: step.color }}
                >
                  Phase {step.number}
                </span>

                {/* Title & Description */}
                <h3 className="text-xl font-extrabold font-poppins text-[#3A3A3A] mb-2 group-hover:text-black transition-colors">
                  {step.title}
                </h3>
                <p className="text-xs leading-relaxed font-inter text-[#6B6B6B]">
                  {step.description}
                </p>
              </div>

              {/* Card Footer Indicator */}
              <div className="pt-6 mt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#3A3A3A]">
                <span className="flex items-center gap-1.5" style={{ color: step.color }}>
                  {isActive && <span className="w-2 h-2 rounded-full animate-ping" style={{ background: step.color }} />}
                  {isActive ? "Active Inspection" : "Hover to Inspect"}
                </span>
                <ArrowRight className={`w-3.5 h-3.5 transition-transform ${isActive ? "translate-x-1" : ""}`} style={{ color: step.color }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Live Workstream Inspector Box (Detailed Active Phase Terminal) ────── */}
      <div
        className="rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden text-white border transition-all duration-500"
        style={{
          background: "linear-gradient(135deg, #3A3A3A 0%, #1A1A1A 70%, #003554 100%)",
          borderColor: `${current.color}40`,
        }}
      >
        {/* Glow backdrop */}
        <div
          className="absolute w-80 h-80 rounded-full blur-[120px] pointer-events-none transition-all duration-700 -top-10 -right-10 opacity-60"
          style={{ background: current.color }}
        />

        {/* Workstream Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6 flex-wrap gap-4">
          <div className="flex items-center space-x-3">
            <span
              className="text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full font-mono shadow-sm"
              style={{
                color: current.color,
                background: `${current.color}20`,
                border: `1px solid ${current.color}40`,
              }}
            >
              Phase {current.number} Live Workstream
            </span>
            <div className="flex items-center space-x-2 text-xs font-mono text-slate-300">
              <span className="w-2 h-2 rounded-full animate-ping" style={{ background: current.color }} />
              <span>Deliverable: {current.deliverable}</span>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-xs font-mono text-slate-400">
            <Activity className="w-3.5 h-3.5" style={{ color: current.color }} />
            <span>Auto-Stepping: {isAutoPlaying ? "ACTIVE" : "PAUSED"}</span>
          </div>
        </div>

        {/* Workstream Content Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Metrics Cards */}
          <div className="lg:col-span-5 space-y-4">
            <h4 className="text-xl font-bold font-poppins text-white flex items-center gap-2">
              <CurrentIcon className="w-5 h-5" style={{ color: current.color }} />
              {current.title} Specifications
            </h4>
            <p className="text-xs md:text-sm text-slate-300 font-inter leading-relaxed">
              Every phase executes under automated regression testing and direct engineering oversight to eliminate project risk.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 pt-2">
              {current.metrics.map((m) => (
                <div
                  key={m.label}
                  className="p-3.5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md flex items-center justify-between"
                >
                  <span className="text-xs font-mono text-slate-300">{m.label}</span>
                  <span className="text-xs font-bold font-mono" style={{ color: current.color }}>
                    {m.val}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Live Code Console */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-slate-950/90 border border-cyan-500/30 p-5 font-mono text-xs shadow-2xl relative">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
                <div className="flex space-x-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-[10px] text-cyan-400 font-mono tracking-widest">
                  phase-{current.number}-workflow.ts
                </span>
              </div>
              <pre className="text-slate-300 overflow-x-auto font-mono text-xs leading-relaxed">
                <code>{current.codeSnippet}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
