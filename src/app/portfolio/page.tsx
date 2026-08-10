"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, TrendingUp, Globe2, Smartphone, Palette, Cloud, Bot, Shield } from "lucide-react";

const categories = ["All", "Web Dev", "Mobile App", "UI/UX Design", "Cloud Solutions", "AI Solutions"];

// All cards: dark half-circle expands from top-left corner
const clipOrigins = [
  { rest: "circle(0% at 0% 0%)", hover: "circle(75% at 0% 0%)" },
  { rest: "circle(0% at 0% 0%)", hover: "circle(75% at 0% 0%)" },
  { rest: "circle(0% at 0% 0%)", hover: "circle(75% at 0% 0%)" },
  { rest: "circle(0% at 0% 0%)", hover: "circle(75% at 0% 0%)" },
  { rest: "circle(0% at 0% 0%)", hover: "circle(75% at 0% 0%)" },
  { rest: "circle(0% at 0% 0%)", hover: "circle(75% at 0% 0%)" },
];

const projects = [
  {
    title: "PayVance Digital Banking",
    category: "Mobile App",
    description: "A secure cross-platform banking portal with multi-signature transaction approval, instant deposits, and biometric security layers built for enterprise fintech clients.",
    techTags: ["React Native", "TypeScript", "Node.js", "SQLite", "Firebase"],
    metricLabel: "Uptime Rating",
    metricValue: "99.99%",
    href: "#",
    icon: <Smartphone className="w-7 h-7" />,
    accentColor: "#FF7625",
    darkCircle: "rgba(58,58,58,0.82)",
  },
  {
    title: "ApexFlow Logistics Dashboard",
    category: "Web Dev",
    description: "Real-time shipping & delivery management with live map routes, custom fleet analytics, automated API relays, and edge-CDN latency optimizations.",
    techTags: ["Next.js", "TypeScript", "PostgreSQL", "Go", "Redis"],
    metricLabel: "Load Latency",
    metricValue: "90ms",
    href: "#",
    icon: <Globe2 className="w-7 h-7" />,
    accentColor: "#FF7625",
    darkCircle: "rgba(58,58,58,0.82)",
  },
  {
    title: "Novasphere Design System",
    category: "UI/UX Design",
    description: "A comprehensive Figma design system & component guide to standardize 14 business application portals with strict design token governance.",
    techTags: ["Figma", "Tailwind CSS", "React", "Design Tokens", "Storybook"],
    metricLabel: "Design Cycle Speed",
    metricValue: "+40%",
    href: "#",
    icon: <Palette className="w-7 h-7" />,
    accentColor: "#FF7625",
    darkCircle: "rgba(58,58,58,0.82)",
  },
  {
    title: "Zenith Cloud Migration",
    category: "Cloud Solutions",
    description: "Containerized deployment & database refactoring migrating a legacy warehousing engine onto serverless cloud infrastructure with zero downtime.",
    techTags: ["AWS", "Terraform", "Docker", "Kubernetes", "GitHub Actions"],
    metricLabel: "Hosting Expenses",
    metricValue: "-30%",
    href: "#",
    icon: <Cloud className="w-7 h-7" />,
    accentColor: "#FF7625",
    darkCircle: "rgba(58,58,58,0.82)",
  },
  {
    title: "Vecta AI Fleet Routing",
    category: "AI Solutions",
    description: "An automated scheduling assistant evaluating driver hours, weather, and route traffic to dramatically cut transit delays using real-time ML inference.",
    techTags: ["Python", "FastAPI", "TensorFlow", "Docker", "Pandas"],
    metricLabel: "Route Efficiency",
    metricValue: "+34%",
    href: "#",
    icon: <Bot className="w-7 h-7" />,
    accentColor: "#FF7625",
    darkCircle: "rgba(58,58,58,0.82)",
  },
  {
    title: "HealthSphere Clinic Portal",
    category: "Web Dev",
    description: "HIPAA-compliant patient management platform with integrated secure messaging, scheduling grids, and encrypted medical file vaults across 3 hospital networks.",
    techTags: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "AWS S3"],
    metricLabel: "HIPAA Audited",
    metricValue: "Passed ✓",
    href: "#",
    icon: <Shield className="w-7 h-7" />,
    accentColor: "#FF7625",
    darkCircle: "rgba(58,58,58,0.82)",
  },
];

function PortfolioCard({
  project,
  index,
  visible,
}: {
  project: (typeof projects)[0];
  index: number;
  visible: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const fromLeft = index % 2 === 0;
  const clip = clipOrigins[index % clipOrigins.length];

  return (
    <div
      className="relative rounded-2xl overflow-hidden cursor-pointer select-none"
      style={{
        background: "#fff",
        border: "1px solid #e8edf2",
        boxShadow: hovered
          ? `0 24px 60px -10px rgba(58, 58, 58,0.14), 0 2px 8px rgba(58, 58, 58,0.06)`
          : "0 2px 12px rgba(58, 58, 58,0.05)",
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translateY(0) translateX(0)"
          : `translateY(28px) translateX(${fromLeft ? "-40px" : "40px"})`,
        transition: [
          `opacity 0.6s cubic-bezier(0.22,1,0.36,1) ${index * 0.1}s`,
          `transform 0.6s cubic-bezier(0.22,1,0.36,1) ${index * 0.1}s`,
          `box-shadow 0.3s ease`,
        ].join(", "),
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* ── Dark half-circle clip-path overlay ─────────────────── */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background: project.darkCircle,
          clipPath: hovered ? clip.hover : clip.rest,
          transition: "clip-path 0.7s cubic-bezier(0.34,1.2,0.64,1)",
        }}
      >
        {/* Accent glow ring inside the dark circle */}
        <div
          className="absolute w-32 h-32 rounded-full opacity-30 blur-2xl"
          style={{
            background: project.accentColor,
            bottom: clip.rest.includes("100% 100%") ? "10%" : "auto",
            top: clip.rest.includes("0% 0%") || clip.rest.includes("0% 100%") || clip.rest.includes("100% 0%") ? (clip.rest.includes("0%") && !clip.rest.includes("100% 100%") ? "10%" : "auto") : "auto",
            right: clip.rest.includes("100%") ? "10%" : "auto",
            left: clip.rest.includes("0%") && clip.rest.includes("0% 1") ? "10%" : clip.rest.includes("0% 0%") ? "10%" : "auto",
          }}
        />
      </div>

      {/* ── Card content ────────────────────────────────────────── */}
      <div className="relative z-20 p-7 flex flex-col h-full">

        {/* Icon + category */}
        <div className="flex items-start justify-between mb-5">
          <div
            className="w-13 h-13 w-[52px] h-[52px] rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-400"
            style={{
              background: hovered ? project.accentColor : `${project.accentColor}15`,
              color: hovered ? "#fff" : project.accentColor,
              transform: hovered ? "scale(1.08) rotate(4deg)" : "scale(1)",
              boxShadow: hovered ? `0 8px 24px ${project.accentColor}50` : "none",
              transition: "all 0.4s cubic-bezier(0.34,1.56,0.64,1)",
            }}
          >
            {project.icon}
          </div>

          <span
            className="text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-full"
            style={{
              color: project.accentColor,
              background: `${project.accentColor}10`,
              border: `1px solid ${project.accentColor}30`,
            }}
          >
            {project.category}
          </span>
        </div>

        {/* Title */}
        <h2 className="text-xl font-extrabold font-poppins text-[#3A3A3A] leading-snug mb-3">
          {project.title}
        </h2>

        {/* Description */}
        <p className="text-sm font-inter text-slate-500 leading-relaxed mb-5 flex-1">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.techTags.slice(0, 4).map((tag) => (
            <span key={tag}
              className="text-[10px] font-mono px-2.5 py-1 rounded-md"
              style={{
                background: hovered ? `${project.accentColor}10` : "#f1f5f9",
                color: hovered ? project.accentColor : "#64748b",
                border: `1px solid ${hovered ? `${project.accentColor}25` : "#e2e8f0"}`,
                transition: "all 0.4s ease",
              }}
            >
              {tag}
            </span>
          ))}
          {project.techTags.length > 4 && (
            <span className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-slate-100 text-slate-400 border border-slate-200">
              +{project.techTags.length - 4}
            </span>
          )}
        </div>

        {/* Footer: metric + CTA */}
        <div
          className="flex items-center justify-between pt-5 border-t"
          style={{ borderColor: hovered ? `${project.accentColor}20` : "#f1f5f9" }}
        >
          <div>
            <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-0.5">
              {project.metricLabel}
            </p>
            <p
              className="text-[1.6rem] font-black font-poppins leading-none transition-colors duration-300"
              style={{ color: hovered ? project.accentColor : "#3A3A3A" }}
            >
              {project.metricValue}
            </p>
          </div>

          <Link href={project.href}
            className="inline-flex items-center gap-2 text-xs font-bold font-poppins px-5 py-2.5 rounded-xl transition-all duration-300 group/btn"
            style={{
              background: hovered ? project.accentColor : "#f1f5f9",
              color: hovered ? "#1A1A1A" : "#334155",
              boxShadow: hovered ? `0 0 20px ${project.accentColor}45` : "none",
            }}
          >
            View Case
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [visible, setVisible] = useState<boolean[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  const filteredProjects = activeFilter === "All"
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  useEffect(() => {
    setVisible(new Array(filteredProjects.length).fill(false));
    const timeouts = filteredProjects.map((_, i) =>
      setTimeout(() => setVisible((prev) => { const n = [...prev]; n[i] = true; return n; }), i * 100 + 60)
    );
    return () => timeouts.forEach(clearTimeout);
  }, [activeFilter]);

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        filteredProjects.forEach((_, i) =>
          setTimeout(() => setVisible((prev) => { const n = [...prev]; n[i] = true; return n; }), i * 100)
        );
        obs.disconnect();
      }
    }, { threshold: 0.08 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#FFFFFF]">
      {/* Subtle header wash */}
      <div className="absolute top-0 left-0 right-0 h-[480px] pointer-events-none"
        style={{ background: "linear-gradient(180deg, rgba(255,118,37,0.05) 0%, transparent 100%)" }} />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-24 md:pt-36 space-y-14">

        {/* ── Hero ──────────────────────────────────────────────── */}
        <section className="text-center space-y-5 max-w-3xl mx-auto px-4 sm:px-6">
          <span
            className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.25em] px-4 py-1.5 rounded-full animate-hero-badge"
            style={{ color: "#3A3A3A", background: "rgba(255,118,37,0.1)", border: "1px solid rgba(255,118,37,0.3)" }}
          >
            Case Studies
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black font-poppins text-[#3A3A3A] leading-[1.08] tracking-tight animate-hero-title">
            Modern software built<br />
            <span style={{ color: "#FF7625" }}>for real outcomes.</span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-slate-500 font-inter leading-relaxed animate-hero-sub">
            A decade of shipping software that actually performs — from fintech banking cores to AI fleet routing engines.
          </p>
          <div className="flex flex-wrap justify-center gap-6 sm:gap-10 pt-4 animate-hero-sub">
            {[
              { value: "50+", label: "Projects Shipped" },
              { value: "98.2%", label: "On-Time Delivery" },
              { value: "3", label: "Global Offices" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-2xl sm:text-3xl font-black font-poppins text-[#3A3A3A]">{s.value}</p>
                <p className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-slate-400 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Filter Tabs ────────────────────────────────────────── */}
        <section className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveFilter(cat)}
              className="text-xs font-bold font-mono uppercase tracking-widest px-5 py-2.5 rounded-full border transition-all duration-300"
              style={{
                background: activeFilter === cat ? "#FF7625" : "#fff",
                color: activeFilter === cat ? "#FFFFFF" : "#64748b",
                borderColor: activeFilter === cat ? "#FF7625" : "#e2e8f0",
                boxShadow: activeFilter === cat ? "0 0 16px rgba(255,118,37,0.4)" : "none",
              }}
            >
              {cat}
            </button>
          ))}
        </section>

        {/* ── Cards Grid ─────────────────────────────────────────── */}
        <section ref={sectionRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, i) => (
            <PortfolioCard key={project.title} project={project} index={i} visible={visible[i] ?? false} />
          ))}
        </section>

        {/* ── Impact Callout ─────────────────────────────────────── */}
        <section
          className="rounded-3xl p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-10 relative overflow-hidden bg-white border border-slate-100"
          style={{ boxShadow: "0 4px 40px rgba(58,58,58,0.06)" }}
        >
          <div className="absolute right-0 top-0 bottom-0 w-72 pointer-events-none"
            style={{ background: "radial-gradient(ellipse at right, rgba(255,118,37,0.08) 0%, transparent 70%)" }} />

          <div className="relative space-y-4 max-w-lg">
            <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full"
              style={{ color: "#3A3A3A", background: "rgba(255,118,37,0.1)", border: "1px solid rgba(255,118,37,0.25)" }}>
              <TrendingUp className="w-3.5 h-3.5 text-[#FF7625]" /> Measurable Impact
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold font-poppins text-[#3A3A3A] leading-snug">
              Empowering team velocity and database speed.
            </h3>
            <p className="text-sm text-slate-500 font-inter leading-relaxed">
              Our enterprise partners report a 32% increase in deployment cycles and 40% reduction in database latency within 90 days of launch.
            </p>
          </div>
          <div className="relative flex-shrink-0 text-center p-8 rounded-2xl bg-slate-50 border border-slate-100">
            <span className="block text-5xl font-black font-poppins text-[#3A3A3A] mb-1">98.2%</span>
            <span className="text-xs font-mono uppercase tracking-widest text-slate-400">On-Time Sprint Delivery</span>
          </div>
        </section>

        {/* ── CTA Banner ─────────────────────────────────────────── */}
        <section
          className="rounded-3xl p-12 md:p-16 text-center space-y-6 relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #3A3A3A 0%, #1A1A1A 70%, #2A2A2A 100%)" }}
        >
          <div className="absolute w-96 h-96 rounded-full blur-[140px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            style={{ background: "rgba(255,118,37,0.18)" }} />
          <div className="relative z-10 max-w-2xl mx-auto space-y-5">
            <h2 className="text-3xl md:text-5xl font-extrabold font-poppins leading-tight"
              style={{ color: "#ffffff", textShadow: "0 2px 20px rgba(0,0,0,0.5)" }}>
              Let&apos;s build your<br />product roadmap.
            </h2>
            <p className="text-base font-inter leading-relaxed text-orange-100">
              Our systems specialists will evaluate your requirements and compile a detailed project scope document.
            </p>
            <div className="pt-2">
              <Link href="/contact"
                className="inline-flex items-center gap-3 text-sm font-bold font-poppins px-8 py-4 rounded-full transition-all duration-300 group"
                style={{
                  background: "linear-gradient(135deg, #FF7625, #FF9A5C)",
                  color: "#FFFFFF",
                  boxShadow: "0 0 36px rgba(255,118,37,0.45)",
                }}
              >
                Consult an Engineer
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
