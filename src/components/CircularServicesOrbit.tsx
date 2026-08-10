"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Globe,
  Smartphone,
  Compass,
  Cloud,
  Cpu,
  ShieldCheck,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Sparkles,
  Layers,
} from "lucide-react";

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  href: string;
  color: string;
  badge: string;
}

export default function CircularServicesOrbit() {
  const [mounted, setMounted] = useState(false);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  const services: ServiceItem[] = [
    {
      id: "web-dev",
      title: "Web Development",
      description: "Custom enterprise portals, high-performance web apps, and headless e-commerce ecosystems engineered for extreme scale.",
      icon: Globe,
      href: "/services#web-development",
      color: "#FF7625",
      badge: "Sub-Second Latency",
    },
    {
      id: "mobile-dev",
      title: "Mobile App Dev",
      description: "Native iOS and Android apps built with React Native and Flutter, focusing on offline capabilities and 120Hz micro-interactions.",
      icon: Smartphone,
      href: "/services#mobile-development",
      color: "#FF9A5C",
      badge: "Cross-Platform Parity",
    },
    {
      id: "ui-ux",
      title: "UI/UX Design",
      description: "Research-driven design systems, user flows, and interface layouts modeled after industry-leading SaaS aesthetics.",
      icon: Compass,
      href: "/services#ui-ux-design",
      color: "#8B5CF6",
      badge: "Figma Design System",
    },
    {
      id: "cloud-solutions",
      title: "Cloud Solutions",
      description: "Multi-region Kubernetes clusters, Docker containerization, and automated Terraform Infrastructure as Code pipelines.",
      icon: Cloud,
      href: "/services#cloud-solutions",
      color: "#3B82F6",
      badge: "99.999% SLA Uptime",
    },
    {
      id: "ai-solutions",
      title: "AI & ML Engines",
      description: "Custom route optimization algorithms, vector search database integrations, and automated LLM inference pipelines.",
      icon: Cpu,
      href: "/services#ai-solutions",
      color: "#EC4899",
      badge: "FastAPI Vector Search",
    },
    {
      id: "cyber-security",
      title: "Cyber Security",
      description: "SOC2 compliance audits, end-to-end AES-256 encryption, biometric hardware vaults, and penetration test verification.",
      icon: ShieldCheck,
      href: "/services#cyber-security",
      color: "#10B981",
      badge: "SOC2 Compliance",
    },
  ];

  const totalServices = services.length;

  // Auto rotation tick - continuously moving in a circle
  useEffect(() => {
    if (!mounted || isPaused) return;

    const timer = setInterval(() => {
      setRotationAngle((prev) => (prev + 0.35) % 360);
    }, 30);

    return () => clearInterval(timer);
  }, [mounted, isPaused]);

  // Rotate to specific service when clicked
  const rotateToService = (index: number) => {
    setActiveIndex(index);
    const targetAngle = -index * (360 / totalServices);
    setRotationAngle(targetAngle);
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % totalServices;
    rotateToService(nextIdx);
  };

  const handlePrev = () => {
    const prevIdx = (activeIndex - 1 + totalServices) % totalServices;
    rotateToService(prevIdx);
  };

  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-8 space-y-12 overflow-hidden">
      {/* ── Section Header ─────────────────────────────────────── */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-gray-200/80">
        <div className="space-y-3 max-w-2xl text-left">
          <span
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-sm"
            style={{
              color: "#3A3A3A",
              background: "rgba(255, 118, 37, 0.12)",
              border: "1px solid rgba(255, 118, 37, 0.28)",
            }}
          >
            <Layers className="w-3.5 h-3.5 text-[#FF7625] animate-spin" style={{ animationDuration: "8s" }} />
            3D Rotating Orbit Architecture
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-poppins text-[#3A3A3A] leading-tight">
            Tailored Engineering &amp; Design Solutions
          </h2>
          <p className="text-sm md:text-base text-[#6B6B6B] font-inter">
            Hover or click any card in the rotating circular orbit to inspect operational specs.
          </p>
        </div>

        {/* Orbit Control Buttons */}
        <div className="flex items-center space-x-3 flex-shrink-0">
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="p-3 rounded-2xl bg-white border border-slate-200 text-[#3A3A3A] hover:bg-[#3A3A3A] hover:text-white shadow-soft transition-all duration-300"
            title={isPaused ? "Play Rotation" : "Pause Rotation"}
          >
            {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>
          <button
            onClick={handlePrev}
            className="p-3 rounded-2xl bg-white border border-slate-200 text-[#3A3A3A] hover:bg-[#FF7625] hover:border-[#FF7625] shadow-soft transition-all duration-300"
            aria-label="Previous service"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="p-3 rounded-2xl bg-white border border-slate-200 text-[#3A3A3A] hover:bg-[#FF7625] hover:border-[#FF7625] shadow-soft transition-all duration-300"
            aria-label="Next service"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* ── 3D Circular Moving Orbit Canvas ────────────────────── */}
      <div
        className="relative w-full py-20 min-h-[580px] flex items-center justify-center select-none"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Glowing Central Softvyank Core Orb */}
        <div className="absolute w-40 h-40 rounded-full bg-[#3A3A3A] border-2 border-[#FF7625]/50 shadow-2xl flex flex-col items-center justify-center text-center p-4 z-10">
          <div className="absolute inset-0 rounded-full bg-[#FF7625]/15 blur-xl animate-pulse" />
          <Sparkles className="w-8 h-8 text-[#FF7625] mb-1 animate-spin" style={{ animationDuration: "12s" }} />
          <span className="text-xs font-bold font-poppins text-white uppercase tracking-wider">
            Softvyank
          </span>
          <span className="text-[10px] font-mono text-orange-300">
            6 Core Systems
          </span>
        </div>

        {/* Orbit Ring Graphics */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1000 600"
          preserveAspectRatio="xMidYMid meet"
        >
          <ellipse
            cx="500"
            cy="300"
            rx="400"
            ry="180"
            fill="none"
            stroke="rgba(255, 118, 37, 0.25)"
            strokeWidth="2"
            strokeDasharray="8 8"
            className="animate-dash"
          />
          <ellipse
            cx="500"
            cy="300"
            rx="240"
            ry="110"
            fill="none"
            stroke="rgba(139, 139, 139, 0.15)"
            strokeWidth="1.5"
          />
        </svg>

        {/* Orbiting Service Cards */}
        {mounted &&
          services.map((service, index) => {
            const ServiceIcon = service.icon;

            const angleStep = 360 / totalServices;
            const currentAngleDeg = (index * angleStep + rotationAngle) % 360;
            const rad = (currentAngleDeg * Math.PI) / 180;

            const radiusX = 390;
            const radiusY = 175;

            const x = Math.sin(rad) * radiusX;
            const y = Math.cos(rad) * radiusY;

            const normalizedY = (y + radiusY) / (radiusY * 2);
            const scale = 0.68 + normalizedY * 0.38;
            const opacity = 0.45 + normalizedY * 0.55;
            const zIndex = Math.round(normalizedY * 100);

            const isFrontCard = normalizedY > 0.65;

            return (
              <div
                key={service.id}
                onClick={() => rotateToService(index)}
                className="absolute w-[290px] md:w-[320px] cursor-pointer transition-all duration-300"
                style={{
                  transform: `translate3d(${x}px, ${y}px, 0px) scale(${scale})`,
                  opacity: opacity,
                  zIndex: zIndex,
                }}
              >
                <div
                  className={`group relative rounded-3xl p-6 transition-all duration-500 flex flex-col justify-between h-[270px] shadow-2xl ${
                    isFrontCard ? "hover:-translate-y-2 border-2" : "border"
                  }`}
                  style={{
                    background: isFrontCard ? "rgba(255, 255, 255, 0.96)" : "rgba(255, 255, 255, 0.85)",
                    borderColor: isFrontCard ? service.color : "rgba(139, 139, 139, 0.2)",
                    backdropFilter: "blur(16px)",
                  }}
                >
                  <div
                    className="absolute top-0 left-0 right-0 h-[3px] rounded-t-3xl transition-opacity duration-300"
                    style={{
                      background: `linear-gradient(90deg, ${service.color}, transparent)`,
                      opacity: isFrontCard ? 1 : 0.4,
                    }}
                  />

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-sm"
                        style={{
                          background: `${service.color}15`,
                          border: `1px solid ${service.color}40`,
                          color: service.color,
                        }}
                      >
                        <ServiceIcon className="w-6 h-6" />
                      </div>

                      <span
                        className="text-[10px] font-bold font-mono px-2.5 py-1 rounded-full shadow-sm"
                        style={{
                          background: `${service.color}15`,
                          color: service.color,
                          border: `1px solid ${service.color}30`,
                        }}
                      >
                        {service.badge}
                      </span>
                    </div>

                    <h3
                      className="text-xl font-extrabold font-poppins mb-2 transition-colors group-hover:text-black"
                      style={{ color: "#3A3A3A" }}
                    >
                      {service.title}
                    </h3>
                    <p className="text-xs leading-relaxed font-inter text-[#6B6B6B] line-clamp-3">
                      {service.description}
                    </p>
                  </div>

                  <Link
                    href={service.href}
                    className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold transition-colors"
                    style={{ color: "#3A3A3A" }}
                  >
                    <span className="group-hover:text-[#FF7625] transition-colors">
                      Explore Solution
                    </span>
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 group-hover:bg-[#3A3A3A] group-hover:text-white"
                      style={{ background: `${service.color}18` }}
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                </div>
              </div>
            );
          })}
      </div>

      {/* ── Active Service Selection Indicator Dots ────────────── */}
      <div className="flex items-center justify-center space-x-2 pt-4">
        {services.map((svc, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={svc.id}
              onClick={() => rotateToService(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                isActive ? "w-8 bg-[#FF7625]" : "w-2.5 bg-slate-300 hover:bg-slate-400"
              }`}
              title={svc.title}
              aria-label={`Go to ${svc.title}`}
            />
          );
        })}
      </div>
    </section>
  );
}
