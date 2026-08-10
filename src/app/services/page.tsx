"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  HelpCircle,
  Code2,
  Smartphone,
  Paintbrush,
  Cloud,
  Cpu,
  ShieldCheck,
  Sparkles,
  Layers,
  ChevronDown,
} from "lucide-react";
import Button from "@/components/Button";

// Inline simple accordion used only in the services page
function SimpleFAQ({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-200/80 py-4">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between text-left gap-4 group">
        <span className="text-sm font-bold text-[#3A3A3A] group-hover:text-[#FF7625] transition-colors font-poppins">{question}</span>
        <ChevronDown className={`w-4 h-4 flex-shrink-0 text-gray-400 transition-transform duration-300 ${open ? 'rotate-180 text-[#FF7625]' : ''}`} />
      </button>
      <div className={`grid transition-all duration-300 ${open ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          <p className="text-sm text-[#666666] font-inter leading-relaxed">{answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  const services = [
    {
      id: "web-development",
      title: "Web Development",
      category: "Sub-Second Web Engines",
      subtitle: "Headless Next.js 16 & GraphQL Ecosystems",
      description:
        "We engineer performant headless web applications and secure enterprise portal platforms. Our builds leverage modular JAMstack frameworks to achieve sub-second page loads and scale gracefully under load.",
      features: [
        "Headless / JAMstack frontend architectures",
        "Secure RESTful & GraphQL API gateway integrations",
        "Core Web Vitals optimizations (99/100 Lighthouse scores)",
        "Strict TypeScript compile-time safety layers",
      ],
      benefits: "Reduces server overhead, enhances search engine indexing natively, and eliminates legacy code bottlenecks.",
      process: "Technical Audit → Database Architecture → Component-Driven Sprints → Optimization Audits",
      technologies: ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL", "GraphQL"],
      imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&auto=format&fit=crop&q=80",
      color: "#FF7625",
      Icon: Code2,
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
        "Local-first databases with automatic cloud sync",
        "Biometric encryption & secure token storage",
        "Background sync & push notification infrastructure",
      ],
      benefits: "Boosts mobile user engagement, maintains complete offline utility, and saves up to 40% on single-codebase builds.",
      process: "User Flows → UI Visual Sprints → Native Integration → App Store Compliance Audits",
      technologies: ["React Native", "Flutter", "Swift", "Kotlin", "SQLite", "Firebase"],
      imageUrl: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900&auto=format&fit=crop&q=80",
      color: "#FF9A5C",
      Icon: Smartphone,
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
        "Tailored responsive layouts for all viewports",
        "Exportable web token design systems",
      ],
      benefits: "Reduces interface confusion, cuts development cycle times, and boosts overall user retention rates.",
      process: "User Interviews → Wireframe Sprints → UI Mockups → Figma Code-Handover",
      technologies: ["Figma", "Adobe CC", "Tailwind CSS", "Framer", "Principle"],
      imageUrl: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=900&auto=format&fit=crop&q=80",
      color: "#FF7625",
      Icon: Paintbrush,
    },
    {
      id: "cloud-solutions",
      title: "Cloud Solutions",
      category: "Multi-Region Distributed Infra",
      subtitle: "Containerized Kubernetes Cluster Environments",
      description:
        "We architect and deploy secure, distributed cloud environments. Our certified solutions architects automate deployments using Infrastructure as Code (IaC) and set up zero-trust access environments.",
      features: [
        "Infrastructure as Code (IaC) via Terraform",
        "CI/CD deployment pipelines (GitHub Actions, GitLab)",
        "Docker container orchestration (Kubernetes, ECS)",
        "Active monitoring & alert relays (Datadog, AWS CloudWatch)",
      ],
      benefits: "Guarantees 99.99% system uptime, lowers monthly hosting expenses, and secures enterprise database storage.",
      process: "Cloud Audit → Architecture Diagramming → Terraform Coding → Staging Audits",
      technologies: ["AWS", "Terraform", "Docker", "Kubernetes", "GitHub Actions", "Vercel"],
      imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900&auto=format&fit=crop&q=80",
      color: "#FF7625",
      Icon: Cloud,
    },
    {
      id: "ai-solutions",
      title: "AI & ML Engine Relays",
      category: "Automated ML & AI Pipelines",
      subtitle: "FastAPI Vector Search & LLM Relays",
      description:
        "We build machine learning algorithms, route calculators, predictive analytics tools, and automated text pipelines. We integrate custom models into clean corporate dashboards.",
      features: [
        "Custom Machine Learning model training & vector search",
        "Natural Language Processing (NLP) text analysis",
        "Predictive metrics & automated classification engines",
        "High-performance API endpoints for custom models",
      ],
      benefits: "Automates repetitive back-office tasks, lowers error rates, and unlocks predictive business insights.",
      process: "Data Feasibility Analysis → Model Training → API Endpoint Wrapping → Dashboard Visuals",
      technologies: ["Python", "FastAPI", "PyTorch", "OpenAI API", "Docker", "Pandas"],
      imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900&auto=format&fit=crop&q=80",
      color: "#FF9A5C",
      Icon: Cpu,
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
      benefits: "Prevents data breaches, guarantees SOC2 compliance readiness, and secures customer PII.",
      process: "Vulnerability Scan → Threat Modeling → Vault Integration → Penetration Test Pass",
      technologies: ["SOC2", "Vault", "AES-256", "OAuth2", "Keycloak", "Docker"],
      imageUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=900&auto=format&fit=crop&q=80",
      color: "#FF7625",
      Icon: ShieldCheck,
    },
  ];

  const faqs = [
    {
      q: "How do you scope a new technical project?",
      a: "We start with a 1-hour scoping interview to document system dependencies, database scales, and user flows. We then deliver a detailed scoping brief with system diagrams, timeline milestones, and initial pricing estimates.",
    },
    {
      q: "Do we get access to the code base during development?",
      a: "Yes. We grant you full access to a private GitHub repository from sprint one. You can inspect commits, pull requests, and deploy staging builds at any point.",
    },
    {
      q: "How do you handle maintenance and support post-launch?",
      a: "Every project includes 30 days of complimentary hyper-care support (bug fixes and server tuning). After that, we offer monthly SLA support agreements to manage package upgrades, monitoring, and secondary feature sprints.",
    },
    {
      q: "What is your typical project timeline?",
      a: "Most custom web platforms and mobile apps take between 8 to 16 weeks to build. Core design systems or cloud migrations are completed faster, usually in 4 to 8 weeks.",
    },
  ];

  // Scroll-triggered IntersectionObserver sliding animation (.view-poll -> .in-view)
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
    <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-12 md:pt-36 md:pb-20 space-y-24 md:space-y-32 overflow-hidden">
      {/* ── 1. Hero Header ─────────────────────────────────────── */}
      <section className="text-center max-w-3xl mx-auto space-y-6 px-4 sm:px-6">
        <span
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-sm animate-hero-badge"
          style={{
            color: "#3A3A3A",
            background: "rgba(255, 118, 37, 0.12)",
            border: "1px solid rgba(255, 118, 37, 0.28)",
          }}
        >
          <Sparkles className="w-3.5 h-3.5 text-[#FF7625]" />
          Enterprise Service Lines
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold font-poppins text-[#3A3A3A] leading-tight animate-hero-title">
          Services engineered for high-velocity scale.
        </h1>
        <p className="text-sm sm:text-base md:text-lg text-[#666666] font-inter leading-relaxed animate-hero-sub">
          From custom application builds to multi-region cloud cluster configurations, we follow strict coding practices, clear timelines, and write typed, maintainable code.
        </p>
      </section>

      {/* ── 2. Alternating Image Service Cards List (.view-poll) ── */}
      <section className="space-y-24">
        {services.map((service, index) => {
          const ServiceIcon = service.Icon;
          const isEven = index % 2 === 1;

          return (
            <div
              key={service.id}
              id={service.id}
              className={`view-poll flex flex-col ${
                isEven ? "lg:flex-row-reverse" : "lg:flex-row"
              } items-center gap-12 lg:gap-16 rounded-3xl p-8 lg:p-12 transition-all duration-1000 shadow-2xl relative overflow-hidden scroll-mt-28`}
              style={{
                background: "rgba(255, 255, 255, 0.94)",
                border: "1.5px solid rgba(139, 139, 139, 0.18)",
                backdropFilter: "blur(16px)",
              }}
            >
              {/* Top Accent Line */}
              <div
                className="absolute top-0 left-0 right-0 h-[3.5px] rounded-t-3xl"
                style={{
                  background: `linear-gradient(90deg, ${service.color}, transparent)`,
                }}
              />

              {/* ── Caption Text Block ───────────────────────────── */}
              <div className="caption flex-1 space-y-6 text-left">
                <div className="space-y-2">
                  <div className="flex items-center space-x-3 mb-2">
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center shadow-sm"
                      style={{
                        background: `${service.color}18`,
                        border: `1px solid ${service.color}35`,
                        color: service.color,
                      }}
                    >
                      <ServiceIcon className="w-5 h-5" />
                    </div>
                    <span
                      className="text-xs font-bold font-mono px-3.5 py-1 rounded-full uppercase tracking-wider"
                      style={{
                        background: `${service.color}15`,
                        color: service.color,
                        border: `1px solid ${service.color}30`,
                      }}
                    >
                      {service.category}
                    </span>
                  </div>

                  <h2 className="text-2xl md:text-4xl font-extrabold font-poppins text-[#3A3A3A]">
                    {service.title}
                  </h2>
                  <h3 className="text-sm font-semibold font-mono text-[#6B6B6B]">
                    {service.subtitle}
                  </h3>
                </div>

                <p className="text-sm md:text-base leading-relaxed text-[#6B6B6B] font-inter">
                  {service.description}
                </p>

                {/* Features Checklist */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-start space-x-2 text-xs md:text-sm text-[#3A3A3A] font-inter">
                      <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: service.color }} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Key Outcome Box */}
                <div
                  className="p-4 rounded-2xl text-xs leading-relaxed font-inter"
                  style={{
                    background: `${service.color}10`,
                    borderLeft: `3px solid ${service.color}`,
                    color: "#3A3A3A",
                  }}
                >
                  <strong className="block mb-1 font-poppins font-bold uppercase tracking-wider text-[10px]" style={{ color: service.color }}>
                    Key Outcome:
                  </strong>
                  {service.benefits}
                </div>

                {/* Tech Stack Pills */}
                <div className="space-y-2">
                  <span className="text-[11px] font-extrabold text-[#3A3A3A] uppercase tracking-wider block font-mono">
                    Engineering Stack
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono font-semibold px-3 py-1 rounded-lg"
                        style={{
                          color: "#3A3A3A",
                          background: "rgba(255, 118, 37, 0.08)",
                          border: "1px solid rgba(255, 118, 37, 0.18)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* ── Image Picture Block ──────────────────────────── */}
              <div className="picture flex-1 w-full max-w-[540px] relative rounded-3xl overflow-hidden shadow-2xl group border border-slate-200/80">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={service.imageUrl}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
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
      </section>

      {/* ── 3. FAQ Accordion Section ───────────────────────────── */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-16 border-t border-gray-200">
        <div className="lg:col-span-4 space-y-4 text-left">
          <span
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full"
            style={{ color: "#3A3A3A", background: "rgba(255, 118, 37,0.12)", border: "1px solid rgba(255, 118, 37,0.25)" }}
          >
            Have Questions?
          </span>
          <h2 className="text-2xl md:text-4xl font-extrabold font-poppins text-[#3A3A3A]">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-[#6B6B6B] font-inter leading-relaxed">
            Can't find the answer you need? Contact our engineering team for specialized architecture assistance.
          </p>
        </div>

        <div className="lg:col-span-8">
          {faqs.map((faq) => (
            <SimpleFAQ key={faq.q} question={faq.q} answer={faq.a} />
          ))}
        </div>
      </section>

      {/* ── 4. CTA Section ────────────────────────────────────── */}
      <section
        className="rounded-3xl text-white p-12 md:p-16 text-center space-y-6 relative overflow-hidden shadow-2xl border border-orange-500/20"
        style={{
          background: "linear-gradient(135deg, #3A3A3A 0%, #1A1A1A 70%, #2A2A2A 100%)",
        }}
      >
        <div className="absolute w-80 h-80 rounded-full bg-[#FF7625]/20 blur-[120px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto space-y-6">
          <h2 className="text-3xl md:text-5xl font-extrabold font-poppins text-white leading-tight">
            Let’s scope your development project.
          </h2>
          <p className="text-sm md:text-base text-orange-100 font-inter leading-relaxed">
            Our systems engineering specialists will detail database structures, user interfaces, security models, and hosting systems.
          </p>
          <div className="pt-2 flex justify-center">
            <Button href="/contact" variant="primary" showArrow={true}>
              Consult an Architect
            </Button>
          </div>
        </div>
      </section>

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
    </div>
  );
}
