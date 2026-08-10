"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Star,
  ShieldCheck,
  Zap,
  Users,
  Sparkles,
  TrendingUp,
  Cpu,
  Globe2,
  Code2,
  Server,
  Layers,
  Activity,
} from "lucide-react";
import Button from "@/components/Button";
import ServiceCard from "@/components/ServiceCard";
import InfiniteCarousel from "@/components/InfiniteCarousel";
import Timeline from "@/components/Timeline";
import ProjectCard from "@/components/ProjectCard";
import TestimonialCard from "@/components/TestimonialCard";
import SoftvyankIntro from "@/components/SoftvyankIntro";
import ParallaxHero from "@/components/ParallaxHero";
import InteractiveTechStudio from "@/components/InteractiveTechStudio";
import SocialCommunityBar from "@/components/SocialCommunityBar";
import CircularServicesOrbit from "@/components/CircularServicesOrbit";

export default function Home() {
  const featuredServices = [
    {
      title: "Web Development",
      description: "Custom enterprise portals, high-performance web apps, and headless e-commerce ecosystems engineered for extreme scale.",
      iconName: "Globe",
      href: "/services#web-development",
    },
    {
      title: "Mobile App Development",
      description: "Native iOS and Android apps built with React Native and Flutter, focusing on offline capabilities and premium micro-interactions.",
      iconName: "Smartphone",
      href: "/services#mobile-development",
    },
    {
      title: "UI/UX Design",
      description: "Research-driven design systems, user flows, and interface layouts modeled after industry-leading SaaS aesthetics.",
      iconName: "Compass",
      href: "/services#ui-ux-design",
    },
  ];

  const valueProps = [
    {
      title: "Security-First Paradigm",
      description: "We bake encryption, penetration-testing audits, and IAM protocols straight into the foundational architecture of every build.",
      Icon: ShieldCheck,
      color: "#FF7625",
    },
    {
      title: "High Performance Engines",
      description: "Our web platforms boast Sub-second load speeds, scoring 95+ in Google Lighthouse and Core Web Vitals natively.",
      Icon: Zap,
      color: "#FF9A5C",
    },
    {
      title: "Dedicated Engineering Squads",
      description: "Work directly with senior developers and certified solutions architects. No outsourcing, no communications blockades.",
      Icon: Users,
      color: "#8B5CF6",
    },
  ];

  const featuredProjects = [
    {
      title: "Fintech Platform",
      category: "Mobile App & Web Dev",
      description: "A secure digital banking dashboard managing $50M+ in recurring transactions, featuring live charts and bank-grade data encryption.",
      techTags: ["Next.js", "TypeScript", "AWS Cloud", "PostgreSQL"],
      metricLabel: "Transaction Speed",
      metricValue: "<120ms",
      href: "/portfolio",
      gradientFrom: "from-blue-500",
      gradientTo: "to-indigo-600",
    },
    {
      title: "AI Logistics Engine",
      category: "AI Solutions",
      description: "An automated route-optimization dashboard utilizing machine learning model pipelines to cut shipping delays by 34%.",
      techTags: ["Python", "FastAPI", "React", "Docker"],
      metricLabel: "Route Efficiency",
      metricValue: "+34%",
      href: "/portfolio",
      gradientFrom: "from-amber-400",
      gradientTo: "to-orange-500",
    },
  ];

  const testimonials = [
    {
      quote: "Softvyank built our SaaS platform from scratch. Their engineering standards are comparable to tech giants, and the site runs blazingly fast.",
      author: "Marcus Vane",
      role: "VP of Engineering",
      company: "ApexFlow Inc.",
    },
    {
      quote: "Their design sense is incredible. They didn't just build our app; they helped design a cohesive design system that our clients absolutely adore.",
      author: "Elena Rostova",
      role: "Chief Product Officer",
      company: "Novasphere",
    },
    {
      quote: "Excellent communication, transparent timeline tracking, and zero code debt. Softvyank is the premium digital partner we were seeking.",
      author: "Sanjay Kumar",
      role: "Founder & CEO",
      company: "PayVance",
    },
  ];

  return (
    <>
      {/* 5-second animated vector intro curtain */}
      <SoftvyankIntro />

      {/* ParallaxHero wraps all below-fold content inside its content section */}
      <ParallaxHero>
        <div className="flex flex-col space-y-28 md:space-y-36 py-20">

          {/* ── 2. Colorful Infinite Tech Stack Marquee ───────────────── */}
          <section className="w-full">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-6 flex items-center justify-between flex-wrap gap-4">
              <span className="text-xs font-bold uppercase tracking-wider font-mono text-[#3A3A3A] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF7625] animate-ping" />
                Enterprise Technology Ecosystem
              </span>
              <span className="text-xs font-mono text-[#6B6B6B]">
                Zero Tech Debt &bull; 100% Type-Safe Standard
              </span>
            </div>
            <InfiniteCarousel />
          </section>

          {/* ── 3. Dynamic About Section (Asymmetric Split Layout) ─────── */}
          <section className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Left Text & Interactive Counters */}
              <div className="lg:col-span-6 space-y-8 text-left">
                <span
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-sm"
                  style={{
                    color: "#3A3A3A",
                    background: "rgba(255, 118, 37, 0.12)",
                    border: "1px solid rgba(255, 118, 37, 0.28)",
                  }}
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#FF7625]" />
                  Who We Are
                </span>

                <h2 className="text-3xl md:text-5xl font-extrabold font-poppins text-[#3A3A3A] leading-tight">
                  We translate complex operations into{" "}
                  <span className="text-brand-gradient">clean digital platforms</span>.
                </h2>

                <div className="space-y-4 text-base leading-relaxed text-[#6B6B6B] font-inter">
                  <p>
                    Founded by veteran systems architects and product designers, Softvyank bridges the gap between high-performance software architecture and intuitive human experiences.
                  </p>
                  <p>
                    Whether refactoring legacy databases, migrating to serverless cloud infrastructure, or building multi-platform mobile apps, we operate under strict quality metrics.
                  </p>
                </div>

                {/* Floating Metric Badges */}
                <div className="grid grid-cols-3 gap-4 pt-2">
                  <div
                    className="p-4 rounded-2xl shadow-soft hover:shadow-md transition-all border animate-float"
                    style={{ background: "rgba(255,255,255,0.9)", borderColor: "rgba(255, 118, 37,0.25)", animationDuration: "5s" }}
                  >
                    <span className="text-2xl font-extrabold font-poppins text-[#3A3A3A] block">150+</span>
                    <span className="text-[11px] font-inter text-[#6B6B6B] font-medium block">Apps Deployed</span>
                  </div>
                  <div
                    className="p-4 rounded-2xl shadow-soft hover:shadow-md transition-all border animate-float"
                    style={{ background: "rgba(255,255,255,0.9)", borderColor: "rgba(255, 118, 37,0.25)", animationDuration: "6s", animationDelay: "1s" }}
                  >
                    <span className="text-2xl font-extrabold font-poppins text-[#FF7625] block">&lt;14ms</span>
                    <span className="text-[11px] font-inter text-[#6B6B6B] font-medium block">API Latency</span>
                  </div>
                  <div
                    className="p-4 rounded-2xl shadow-soft hover:shadow-md transition-all border animate-float"
                    style={{ background: "rgba(255,255,255,0.9)", borderColor: "rgba(255, 118, 37,0.25)", animationDuration: "5.5s", animationDelay: "2s" }}
                  >
                    <span className="text-2xl font-extrabold font-poppins text-[#10B981] block">99.99%</span>
                    <span className="text-[11px] font-inter text-[#6B6B6B] font-medium block">Target Uptime</span>
                  </div>
                </div>

                <div className="pt-2">
                  <Button href="/about" variant="primary" showArrow={true}>
                    Read Full Story
                  </Button>
                </div>
              </div>

              {/* Right Graphical Interactive Card (Continuous Floating Animation) */}
              <div className="lg:col-span-6 flex justify-center relative">
                <div
                  className="w-full max-w-[480px] rounded-3xl p-8 shadow-2xl relative overflow-hidden text-white border border-cyan-500/30 animate-float"
                  style={{
                    background: "linear-gradient(135deg, #3A3A3A 0%, #1A1A1A 70%, #003554 100%)",
                    animationDuration: "7s",
                  }}
                >
                  {/* Ambient Glow */}
                  <div className="absolute w-64 h-64 rounded-full bg-[#FF7625]/20 blur-[100px] top-0 right-0 pointer-events-none" />

                  {/* Header */}
                  <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                    <div className="flex items-center space-x-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FF7625] animate-ping" />
                      <span className="text-xs font-mono font-bold text-cyan-200 uppercase tracking-widest">
                        Softvyank Core Engine
                      </span>
                    </div>
                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      v4.8 Verified
                    </span>
                  </div>

                  {/* Feature Stack Cards */}
                  <div className="space-y-4 mb-8">
                    <div className="p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md flex items-center justify-between transform hover:translate-x-2 transition-transform">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-xl bg-[#FF7625]/20 flex items-center justify-center text-[#FF7625]">
                          <Code2 className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold font-poppins">Strict Type Systems</h4>
                          <p className="text-xs text-slate-300">100% TypeScript compile-time safety</p>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-bold text-[#FF7625]">Passed</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md flex items-center justify-between transform translate-x-3 hover:translate-x-4 transition-transform">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-300">
                          <Server className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold font-poppins">Multi-Region Edge</h4>
                          <p className="text-xs text-slate-300">Sub-second CDN routing worldwide</p>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-bold text-purple-300">Active</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md flex items-center justify-between transform hover:translate-x-2 transition-transform">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-300">
                          <ShieldCheck className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold font-poppins">E2E Biometric Security</h4>
                          <p className="text-xs text-slate-300">SOC2 & AES-256 vault encryption</p>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-bold text-emerald-300">Shielded</span>
                    </div>
                  </div>

                  {/* Live Status Bar */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-300">
                    <span>Engineering Parity: <strong className="text-white">100% In-House</strong></span>
                    <span className="text-[#FF7625] font-bold">Zero Gatekeeping</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ── 4. Circular 3D Rotating Services Orbit ─────── */}
          <CircularServicesOrbit />

          {/* ── 4.5 Interactive Architecture Studio (Band on Animation) ── */}
          <InteractiveTechStudio />

          {/* ── 5. Why Choose Softvyank (Interactive Advantage Grid) ────── */}
          <section className="max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Value Props List */}
              <div className="lg:col-span-6 space-y-8 text-left">
                <div className="space-y-3">
                  <span
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-sm"
                    style={{
                      color: "#3A3A3A",
                      background: "rgba(255, 118, 37, 0.12)",
                      border: "1px solid rgba(255, 118, 37, 0.28)",
                    }}
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#FF7625]" />
                    The Softvyank Advantage
                  </span>
                  <h2 className="text-3xl md:text-5xl font-extrabold font-poppins text-[#3A3A3A] leading-tight">
                    Why Global Brands Trust Us
                  </h2>
                  <p className="text-sm md:text-base text-[#6B6B6B] font-inter">
                    We design clean code and intuitive experiences engineered for enterprise longevity.
                  </p>
                </div>

                <div className="space-y-6">
                  {valueProps.map((prop) => {
                    const PropIcon = prop.Icon;
                    return (
                      <div
                        key={prop.title}
                        className="group flex items-start space-x-4 p-4 rounded-2xl transition-all duration-300 hover:bg-white hover:shadow-lg border border-transparent hover:border-cyan-400/20"
                      >
                        <div
                          className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110 shadow-sm"
                          style={{
                            background: `${prop.color}15`,
                            border: `1px solid ${prop.color}30`,
                            color: prop.color,
                          }}
                        >
                          <PropIcon className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold font-poppins text-[#3A3A3A] mb-1 group-hover:text-[#FF7625] transition-colors">
                            {prop.title}
                          </h3>
                          <p className="text-sm text-[#6B6B6B] font-inter leading-relaxed">
                            {prop.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Interactive Compliance Dashboard Graphic */}
              <div className="lg:col-span-6 flex justify-center">
                <div
                  className="w-full max-w-[480px] p-8 rounded-3xl shadow-2xl space-y-6 relative overflow-hidden border"
                  style={{
                    background: "rgba(255, 255, 255, 0.92)",
                    borderColor: "rgba(255, 118, 37, 0.25)",
                    backdropFilter: "blur(16px)",
                  }}
                >
                  {/* Card Header */}
                  <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                    <div>
                      <h3 className="text-xl font-bold font-poppins text-[#3A3A3A]">
                        Quality Compliance Checklist
                      </h3>
                      <p className="text-xs text-[#6B6B6B] font-mono mt-0.5">Automated CI/CD Scans Enabled</p>
                    </div>
                    <div className="w-10 h-10 rounded-2xl bg-[#FF7625]/15 flex items-center justify-center text-[#FF7625] border border-[#FF7625]/30">
                      <Star className="w-5 h-5 fill-[#FF7625]" />
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-mono font-bold text-[#3A3A3A]">
                      <span>Compliance Score</span>
                      <span className="text-[#10B981]">100% Passed</span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden p-0.5 border border-slate-200">
                      <div className="h-full rounded-full bg-gradient-to-r from-[#FF7625] to-[#10B981] w-full animate-pulse" />
                    </div>
                  </div>

                  {/* Checklist Items */}
                  <div className="space-y-3.5 pt-2">
                    {[
                      "Clean ESLint, Prettier, TypeScript strict checks",
                      "WCAG 2.1 Accessibility compliance guidelines",
                      "Strict Unit & Integration testing routines",
                      "Automated security scans in deployment pipelines",
                      "Dockerized local environments for dev parity",
                    ].map((item) => (
                      <div
                        key={item}
                        className="flex items-center space-x-3 text-sm text-[#3A3A3A] font-inter p-2.5 rounded-xl bg-slate-50 border border-slate-100 transition-all hover:bg-white hover:shadow-sm"
                      >
                        <CheckCircle2 className="w-5 h-5 text-[#10B981] flex-shrink-0" />
                        <span className="font-semibold">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ── 6. Development Process Timeline ────────────────────────── */}
          <section className="max-w-7xl mx-auto px-6 lg:px-8 space-y-16 text-center">
            <div className="space-y-3 max-w-2xl mx-auto">
              <span
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-sm"
                style={{
                  color: "#3A3A3A",
                  background: "rgba(255, 118, 37, 0.12)",
                  border: "1px solid rgba(255, 118, 37, 0.28)",
                }}
              >
                <Activity className="w-3.5 h-3.5 text-[#FF7625]" />
                Our Methods
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold font-poppins text-[#3A3A3A] leading-tight">
                How We Build Premium Software
              </h2>
              <p className="text-sm md:text-base text-[#6B6B6B] font-inter">
                A collaborative, high-velocity roadmap designed to deliver value from sprint one.
              </p>
            </div>

            <Timeline />
          </section>

          {/* ── 7. Portfolio Showcase (Featured Case Studies) ─────────── */}
          <section className="max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-gray-200/80">
              <div className="space-y-3 max-w-2xl text-left">
                <span
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-sm"
                  style={{
                    color: "#3A3A3A",
                    background: "rgba(255, 118, 37, 0.12)",
                    border: "1px solid rgba(255, 118, 37, 0.28)",
                  }}
                >
                  <Globe2 className="w-3.5 h-3.5 text-[#FF7625]" />
                  Proof of Work
                </span>
                <h2 className="text-3xl md:text-5xl font-extrabold font-poppins text-[#3A3A3A] leading-tight">
                  Featured Case Studies
                </h2>
                <p className="text-sm md:text-base text-[#6B6B6B] font-inter">
                  Explore platforms engineered for fintech leaders, logistics hubs, and enterprise clients.
                </p>
              </div>

              <div className="flex-shrink-0">
                <Button href="/portfolio" variant="primary" showArrow={true}>
                  Explore Portfolio
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredProjects.map((project) => (
                <ProjectCard
                  key={project.title}
                  title={project.title}
                  category={project.category}
                  description={project.description}
                  techTags={project.techTags}
                  metricLabel={project.metricLabel}
                  metricValue={project.metricValue}
                  href={project.href}
                  gradientFrom={project.gradientFrom}
                  gradientTo={project.gradientTo}
                />
              ))}
            </div>
          </section>

          {/* ── 8. Testimonials (Client Success Grid) ──────────────────── */}
          <section className="max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
            <div className="text-center space-y-3 max-w-2xl mx-auto">
              <span
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-sm"
                style={{
                  color: "#3A3A3A",
                  background: "rgba(255, 118, 37, 0.12)",
                  border: "1px solid rgba(255, 118, 37, 0.28)",
                }}
              >
                <Star className="w-3.5 h-3.5 fill-[#FF7625] text-[#FF7625]" />
                Client Success
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold font-poppins text-[#3A3A3A] leading-tight">
                What Our Partners Say
              </h2>
              <p className="text-sm md:text-base text-[#6B6B6B] font-inter">
                Hear from product leaders and founders who scale their engineering capacity with us.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((t) => (
                <TestimonialCard
                  key={t.author}
                  quote={t.quote}
                  author={t.author}
                  role={t.role}
                  company={t.company}
                />
              ))}
            </div>
          </section>

          {/* ── 9. CTA Banner (Interactive Scoping Launcher) ───────────── */}
          <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-12">
            <div
              className="rounded-3xl text-white p-12 md:p-16 text-center space-y-8 relative overflow-hidden shadow-2xl border border-cyan-500/30"
              style={{
                background: "linear-gradient(135deg, #3A3A3A 0%, #1A1A1A 60%, #003554 100%)",
              }}
            >
              {/* Background Glow Blobs */}
              <div
                className="absolute rounded-full blur-[140px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                style={{ width: "360px", height: "360px", background: "rgba(255, 118, 37,0.18)" }}
              />
              <div
                className="absolute top-0 left-1/2 -translate-x-1/2 h-[3px] w-48 rounded-full"
                style={{ background: "linear-gradient(90deg, transparent, #FF7625, transparent)" }}
              />

              <div className="relative z-10 max-w-3xl mx-auto space-y-6">
                <div className="inline-flex items-center space-x-2 bg-emerald-500/15 border border-emerald-500/30 px-4 py-1.5 rounded-full text-xs font-mono font-bold text-emerald-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>Solutions Architect Available Today</span>
                </div>

                <h2 className="text-3xl md:text-5xl font-extrabold font-poppins text-white leading-tight">
                  Ready to engineer your next digital breakthrough?
                </h2>
                <p className="text-base font-inter leading-relaxed text-slate-300 max-w-2xl mx-auto">
                  Book a scoping call with our Lead Solutions Architect. We&apos;ll map your system architecture diagram and deliver a detailed technical scoping document.
                </p>
                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button href="/contact" variant="cyan" showArrow={true}>
                    Schedule Scoping Call
                  </Button>
                  <Link
                    href="/services"
                    className="inline-flex items-center justify-center text-sm font-semibold px-6 py-3.5 rounded-full border border-white/20 hover:border-cyan-400 bg-white/10 hover:bg-white/20 transition-all text-white backdrop-blur-md"
                  >
                    View Tech Services
                  </Link>
                </div>
              </div>
            </div>
          </section>

        </div>
      </ParallaxHero>
    </>
  );
}
