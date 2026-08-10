"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe, Smartphone, Compass, Cloud, Cpu, ShieldCheck, Sparkles, CheckCircle2 } from "lucide-react";

interface ServiceItem {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  description: string;
  features: string[];
  imageUrl: string;
  href: string;
  color: string;
  icon: React.ComponentType<{ className?: string }>;
}

export default function AlternatingServicesSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const services: ServiceItem[] = [
    {
      id: "web-development",
      title: "Web Development",
      category: "Sub-Second Web Engines",
      subtitle: "Headless Next.js 16 & GraphQL Ecosystems",
      description:
        "We engineer performant headless web applications and secure enterprise portal platforms. Our builds leverage modular JAMstack frameworks to achieve sub-second page loads and scale gracefully under massive traffic spikes.",
      features: [
        "Headless Next.js 16 & React JAMstack architecture",
        "Secure RESTful & GraphQL API gateway integrations",
        "Core Web Vitals optimization (99/100 Lighthouse scores)",
        "Strict TypeScript compile-time safety layers",
      ],
      imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&auto=format&fit=crop&q=80",
      href: "/services#web-development",
      color: "#FF7625",
      icon: Globe,
    },
    {
      id: "mobile-development",
      title: "Mobile App Development",
      category: "Cross-Platform Parity",
      subtitle: "Native iOS & Android React Ecosystems",
      description:
        "Our team designs and develops native iOS and Android ecosystems. We focus on offline storage parity, smooth 120Hz gesture animations, biometric security, and clean device integration.",
      features: [
        "Cross-platform parity using React Native or Flutter",
        "Local-first SQLite databases with automatic cloud sync",
        "Biometric encryption & secure hardware token storage",
        "Background sync & push notification infrastructure",
      ],
      imageUrl: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900&auto=format&fit=crop&q=80",
      href: "/services#mobile-development",
      color: "#FF9A5C",
      icon: Smartphone,
    },
    {
      id: "ui-ux-design",
      title: "UI/UX Architecture",
      category: "Human-Centric Interfaces",
      subtitle: "Systematic Figma Design Systems",
      description:
        "We build intuitive products by researching user workflows. Our design team establishes structured design systems in Figma, ensuring visual styles transition seamlessly into clean React & CSS code.",
      features: [
        "Interactive high-fidelity clickable Figma prototypes",
        "Quantitative user research & WCAG 2.1 AAA accessibility",
        "Standardized design tokens & component libraries",
        "Design sprint wireframes and visual design guides",
      ],
      imageUrl: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=900&auto=format&fit=crop&q=80",
      href: "/services#ui-ux-design",
      color: "#8B5CF6",
      icon: Compass,
    },
    {
      id: "cloud-solutions",
      title: "Cloud Infrastructure",
      category: "Multi-Region Distributed Infra",
      subtitle: "Containerized Kubernetes Cluster Environments",
      description:
        "Infrastructure as Code configurations automating load balancing, multi-region database replication, Docker containerization, and zero-downtime CI/CD deployment pipelines.",
      features: [
        "AWS, GCP, and Azure serverless cluster configurations",
        "Terraform Infrastructure as Code (IaC) deployment",
        "Docker & Kubernetes container orchestration",
        "Auto-scaling database clusters with 99.999% SLA uptime",
      ],
      imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900&auto=format&fit=crop&q=80",
      href: "/services#cloud-solutions",
      color: "#3B82F6",
      icon: Cloud,
    },
    {
      id: "ai-solutions",
      title: "AI & ML Engine Relays",
      category: "Automated ML & AI Pipelines",
      subtitle: "FastAPI Vector Search & LLM Relays",
      description:
        "Custom machine learning route optimization engines, vector search database integrations, and retrieval-augmented generation (RAG) pipelines tailored to operational enterprise data.",
      features: [
        "FastAPI & PyTorch vector embedding stream relays",
        "Pinecone & Redis vector database integrations",
        "Custom LLM fine-tuning & prompt routing pipelines",
        "Real-time operational predictive analytics",
      ],
      imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900&auto=format&fit=crop&q=80",
      href: "/services#ai-solutions",
      color: "#EC4899",
      icon: Cpu,
    },
    {
      id: "cyber-security",
      title: "Cyber Security & Audits",
      category: "Bank-Grade Encryption",
      subtitle: "SOC2 Compliance & Penetration Testing",
      description:
        "We integrate encryption, IAM protocols, biometric hardware vaults, and automated vulnerability scanning directly into your application codebase to protect enterprise intellectual property.",
      features: [
        "SOC2 & ISO 27001 compliance audit preparation",
        "End-to-end AES-256 vault data encryption",
        "Automated SAST/DAST pipeline security scans",
        "Zero-trust API gateway security architecture",
      ],
      imageUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=900&auto=format&fit=crop&q=80",
      href: "/services#cyber-security",
      color: "#10B981",
      icon: ShieldCheck,
    },
  ];

  // Scroll-triggered IntersectionObserver sliding animation
  useEffect(() => {
    const elems = document.querySelectorAll(".view-poll");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
          } else {
            entry.target.classList.remove("in-view");
          }
        });
      },
      { threshold: 0.15 }
    );

    elems.forEach((elem) => observer.observe(elem));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={containerRef} className="max-w-7xl mx-auto px-6 lg:px-8 space-y-24 py-12 overflow-hidden">
      {/* ── Section Header ─────────────────────────────────────── */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-sm"
          style={{
            color: "#3A3A3A",
            background: "rgba(255, 118, 37, 0.12)",
            border: "1px solid rgba(255, 118, 37, 0.28)",
          }}
        >
          <Sparkles className="w-3.5 h-3.5 text-[#FF7625]" />
          What We Deliver
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold font-poppins text-[#3A3A3A] leading-tight">
          Tailored Engineering &amp; Design Solutions
        </h2>
        <p className="text-sm md:text-base text-[#6B6B6B] font-inter">
          Explore our core service lines featuring interactive image cards, scroll-triggered slide-in animations, and enterprise specifications.
        </p>
      </div>

      {/* ── Alternating Sliding Cards List (.view-poll) ─────────── */}
      <div className="space-y-24">
        {services.map((service, index) => {
          const ServiceIcon = service.icon;
          const isEven = index % 2 === 1;

          return (
            <div
              key={service.id}
              className={`view-poll flex flex-col ${
                isEven ? "lg:flex-row-reverse" : "lg:flex-row"
              } items-center gap-12 lg:gap-16 rounded-3xl p-8 lg:p-12 transition-all duration-1000 shadow-2xl relative overflow-hidden`}
              style={{
                background: "rgba(255, 255, 255, 0.92)",
                border: "1.5px solid rgba(139, 139, 139, 0.18)",
                backdropFilter: "blur(16px)",
              }}
            >
              {/* Top Border Glow Accent */}
              <div
                className="absolute top-0 left-0 right-0 h-[3px] rounded-t-3xl"
                style={{
                  background: `linear-gradient(90deg, ${service.color}, transparent)`,
                }}
              />

              {/* ── Caption Text Block ───────────────────────────── */}
              <div className="caption flex-1 space-y-6 text-left">
                <div className="space-y-2">
                  <div className="flex items-center space-x-3 mb-2">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shadow-sm"
                      style={{
                        background: `${service.color}18`,
                        border: `1px solid ${service.color}35`,
                        color: service.color,
                      }}
                    >
                      <ServiceIcon className="w-5 h-5" />
                    </div>
                    <span
                      className="text-xs font-bold font-mono px-3 py-1 rounded-full uppercase tracking-wider"
                      style={{
                        background: `${service.color}15`,
                        color: service.color,
                        border: `1px solid ${service.color}30`,
                      }}
                    >
                      {service.category}
                    </span>
                  </div>

                  <h3 className="text-2xl md:text-4xl font-extrabold font-poppins text-[#3A3A3A]">
                    {service.title}
                  </h3>
                  <h4 className="text-sm font-semibold font-mono text-[#6B6B6B]">
                    {service.subtitle}
                  </h4>
                </div>

                <p className="text-sm md:text-base leading-relaxed text-[#6B6B6B] font-inter">
                  {service.description}
                </p>

                {/* Feature Bullet List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {service.features.map((feat) => (
                    <div key={feat} className="flex items-start space-x-2.5 text-xs md:text-sm text-[#3A3A3A] font-inter">
                      <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: service.color }} />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4">
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-2 text-sm font-bold px-6 py-3 rounded-full transition-all duration-300 shadow-md group"
                    style={{
                      background: "#3A3A3A",
                      color: "#ffffff",
                    }}
                  >
                    Explore {service.title}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" style={{ color: service.color }} />
                  </Link>
                </div>
              </div>

              {/* ── Image Picture Block ──────────────────────────── */}
              <div className="picture flex-1 w-full max-w-[540px] relative rounded-2xl overflow-hidden shadow-2xl group">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={service.imageUrl}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Glass overlay gradient */}
                  <div
                    className="absolute inset-0 opacity-30 group-hover:opacity-10 transition-opacity duration-500"
                    style={{
                      background: `linear-gradient(135deg, ${service.color}40 0%, #3A3A3A80 100%)`,
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── CSS Styles for Slide-In Animations ──────────────────── */}
      <style jsx>{`
        .view-poll {
          opacity: 0;
          transition: all 0.9s cubic-bezier(0.16, 1, 0.3, 1);
        }

        /* Odd items (1st, 3rd, 5th) slide in from left */
        .view-poll:nth-of-type(odd) {
          transform: translateX(-80px);
        }

        /* Even items (2nd, 4th, 6th) slide in from right */
        .view-poll:nth-of-type(even) {
          transform: translateX(80px);
        }

        /* When scrolled into view */
        .view-poll.in-view {
          opacity: 1;
          transform: translateX(0);
        }
      `}</style>
    </section>
  );
}
