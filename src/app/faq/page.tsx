"use client";

import React, { useState, useEffect, useRef } from "react";
import { Search, Mail, Phone, ArrowRight, Zap, Shield, Layers, Cloud, Bot, HelpCircle } from "lucide-react";
import FAQAccordion from "@/components/FAQAccordion";

const categories = ["All", "General", "Services", "Cloud", "Support"];

const categoryIcons: Record<string, React.ReactNode> = {
  All: <Layers className="w-4 h-4" />,
  General: <HelpCircle className="w-4 h-4" />,
  Services: <Zap className="w-4 h-4" />,
  Cloud: <Cloud className="w-4 h-4" />,
  Support: <Shield className="w-4 h-4" />,
};

const faqs = [
  {
    q: "What types of industries do you serve?",
    a: "We primarily support sectors requiring highly secure transaction records or massive API scalability — including fintech platforms, digital health networks, real-time logistics dashboards, and enterprise SaaS systems. Our stack handles everything from high-frequency trading backends to HIPAA-compliant medical records portals.",
    category: "General",
  },
  {
    q: "Are the engineers on my project in-house?",
    a: "Yes, 100%. Every single line of code is engineered by our full-time, in-house staff located across our New York, London, and Munich offices. We do not outsource development or design to third-party vendors or freelancers — ever. You speak directly with the engineers building your product.",
    category: "General",
  },
  {
    q: "How does your sprint lifecycle work?",
    a: "We operate in 2-week agile sprints. At the end of each sprint, you receive a live staging environment demo, updated release notes, database change logs, and a planning session for the next sprint backlog. Clients have direct access to our sprint boards via Linear.app.",
    category: "Services",
  },
  {
    q: "Do you build cross-platform or native mobile apps?",
    a: "We build both. For most projects, we recommend React Native or Flutter for cross-platform coverage — reducing engineering overhead by up to 40%. For applications requiring deep hardware integration (cameras, BLE, sensors), we build native iOS (Swift) and Android (Kotlin) products.",
    category: "Services",
  },
  {
    q: "What databases do you recommend for enterprise projects?",
    a: "For relational models requiring ACID compliance we use PostgreSQL. For time-series analytics and edge caching we deploy Redis and TimescaleDB. For high-throughput unstructured data we use AWS DynamoDB or MongoDB Atlas. Every schema is versioned and migrated through Flyway or Liquibase.",
    category: "General",
  },
  {
    q: "Can you migrate our legacy systems to the cloud?",
    a: "Yes, this is one of our core specialties. We containerize legacy applications using Docker, write Infrastructure-as-Code using Terraform, and orchestrate migrations to serverless AWS or Google Cloud environments — with zero downtime using blue-green deployment strategies.",
    category: "Cloud",
  },
  {
    q: "Do you sign NDAs before reviewing our project?",
    a: "Absolutely. We sign a mutually binding NDA before receiving any system specifications, wireframes, database schemas, or proprietary documentation. Our standard NDA template is available on request and can be replaced with your legal team's version.",
    category: "General",
  },
  {
    q: "What happens if a bug is discovered after launch?",
    a: "Every Softvyank launch includes a 30-day hyper-care warranty. Any bugs, performance regressions, or edge-case failures discovered during this window are patched within 48 hours at zero cost. Critical production-breaking bugs are handled within 4 hours under our emergency SLA.",
    category: "Support",
  },
  {
    q: "What does your cloud infrastructure stack look like?",
    a: "We use AWS multi-region deployments with CloudFront CDN, Application Load Balancers, ECS Fargate for container orchestration, RDS Aurora for relational databases, and Route 53 for global DNS failover. All infrastructure is defined as code and version-controlled in private Git repositories.",
    category: "Cloud",
  },
  {
    q: "Do you offer post-launch support and maintenance plans?",
    a: "Yes. After the 30-day hyper-care period, we offer structured retainer plans starting at 20 hours/month for ongoing bug fixes, dependency updates, security patches, and feature velocity sprints. Retainer clients receive priority queue positioning and a dedicated engineering contact.",
    category: "Support",
  },
  {
    q: "How do you handle UI/UX design within the process?",
    a: "Design runs in parallel with engineering — not before it. Our UX researchers and senior UI designers deliver wireframes in Figma by week 2, high-fidelity prototypes by week 4, and all final design tokens (colors, typography, spacing) are handed off directly to frontend engineers in the same repository.",
    category: "Services",
  },
  {
    q: "What AI and ML capabilities does Softvyank offer?",
    a: "We build production-grade AI systems including LLM integration layers (OpenAI, Anthropic, local LLaMA models), vector search pipelines using Pinecone or Weaviate, recommendation engines, real-time anomaly detection, and custom ML model training on PyTorch or TensorFlow — all served via FastAPI microservices.",
    category: "Services",
  },
];

const accent = "#FF7625";
const navyDark = "#3A3A3A";

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [visible, setVisible] = useState<boolean[]>([]);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const filtered = faqs.filter((faq) => {
    const matchesSearch =
      faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.a.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "All" || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  // Intersection observer stagger reveal
  useEffect(() => {
    setVisible(new Array(filtered.length).fill(false));
    setOpenIndex(null);

    const timeouts = filtered.map((_, i) =>
      setTimeout(() => {
        setVisible((prev) => {
          const next = [...prev];
          next[i] = true;
          return next;
        });
      }, i * 80)
    );
    return () => timeouts.forEach(clearTimeout);
  }, [filtered.length, activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 pt-28 pb-24 md:pt-36 space-y-16">

        {/* ── Hero ──────────────────────────────────────────────── */}
        <section className="text-center space-y-6 max-w-3xl mx-auto px-4 sm:px-6">
          <span
            className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.25em] px-4 py-1.5 rounded-full animate-hero-badge"
            style={{ color: navyDark, background: "rgba(255, 118, 37,0.1)", border: "1px solid rgba(255, 118, 37,0.3)" }}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            FAQ Center
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black font-poppins leading-none tracking-tight animate-hero-title" style={{ color: navyDark }}>
            Got Questions?
            <br />
            <span style={{ color: accent }}>
              We&apos;ve Got Answers.
            </span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-slate-500 font-inter leading-relaxed animate-hero-sub">
            Everything you need to know about our development cycles, engineering architecture, cloud migrations, and engagement models.
          </p>
        </section>

        {/* ── Animated Search Bar ────────────────────────────────── */}
        <section className="max-w-2xl mx-auto">
          <div className="relative group">
            <div
              className="absolute inset-0 rounded-2xl blur-md transition-opacity duration-300 opacity-0 group-focus-within:opacity-100"
              style={{ background: "radial-gradient(ellipse, rgba(255,118,37,0.2) 0%, transparent 70%)" }}
            />
            <div
              className="relative flex items-center gap-3 px-5 py-4 rounded-2xl border transition-all duration-300"
              style={{
                background: "#f8fafc",
                borderColor: "rgba(58,58,58,0.1)",
              }}
            >
              <Search className="w-5 h-5 text-slate-400 flex-shrink-0 group-focus-within:text-[#FF7625] transition-colors duration-300" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions — try 'NDA', 'sprint', 'cloud'..."
                className="flex-1 bg-transparent text-sm font-inter text-slate-700 placeholder-slate-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="text-slate-400 hover:text-slate-700 transition-colors text-xs font-mono"
                >
                  ✕ clear
                </button>
              )}
            </div>
          </div>
        </section>

        {/* ── Category Filter Tabs ───────────────────────────────── */}
        <section className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => {
            const isActive = cat === activeCategory;
            return (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setOpenIndex(null); }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold font-mono uppercase tracking-widest transition-all duration-300"
                style={{
                  background: isActive ? accent : "#f1f5f9",
                  color: isActive ? "#FFFFFF" : "#64748b",
                  border: `1px solid ${isActive ? accent : "#e2e8f0"}`,
                }}
              >
                {categoryIcons[cat]}
                {cat}
                <span
                  className="text-[10px] rounded-full px-1.5 py-0.5"
                  style={{ background: isActive ? "rgba(255,255,255,0.2)" : "#e2e8f0" }}
                >
                  {cat === "All" ? faqs.length : faqs.filter((f) => f.category === cat).length}
                </span>
              </button>
            );
          })}
        </section>

        {/* ── FAQ Accordion List ─────────────────────────────────── */}
        <section>
          {filtered.length > 0 ? (
            <div
              className="rounded-3xl overflow-hidden"
              style={{ background: "#f8fafc", border: "1px solid rgba(58,58,58,0.08)", boxShadow: "0 4px 40px rgba(58,58,58,0.06)" }}
            >
              {filtered.map((faq, i) => (
                <div
                  key={faq.q}
                  ref={(el) => { itemRefs.current[i] = el; }}
                  className="transition-all duration-500"
                  style={{
                    opacity: visible[i] ? 1 : 0,
                    transform: visible[i] ? "translateY(0)" : "translateY(20px)",
                    transitionDelay: `${i * 40}ms`,
                  }}
                >
                  <FAQAccordion
                    question={faq.q}
                    answer={faq.a}
                    index={i}
                    category={faq.category}
                    isOpen={openIndex === i}
                    onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center space-y-4">
              <div className="text-5xl">🔍</div>
              <p className="text-slate-500 font-inter text-sm">
                No results for{" "}
                <span className="text-slate-800 font-bold">&quot;{searchQuery}&quot;</span>
                . Try a different keyword.
              </p>
            </div>
          )}
        </section>

        {/* ── Still have questions CTA ──────────────────────────── */}
        <section
          className="rounded-3xl p-8 md:p-12 text-center space-y-6 relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #3A3A3A 0%, #1A1A1A 100%)", border: "1px solid rgba(255,118,37,0.3)" }}
        >
          {/* Ambient glow */}
          <div className="absolute inset-0 pointer-events-none" style={{
            background: "radial-gradient(ellipse 60% 60% at 50% 100%, rgba(255,118,37,0.15) 0%, transparent 70%)"
          }} />

          <div className="relative space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold font-poppins" style={{ color: "#ffffff", textShadow: "0 2px 16px rgba(0,0,0,0.5)" }}>
              Still have questions?
            </h2>
            <p className="text-sm font-inter max-w-md mx-auto leading-relaxed text-orange-100">
              Our senior engineers answer directly — no support tickets, no chatbots.
            </p>
          </div>

          <div className="relative flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="mailto:build@softvyank.com"
              className="inline-flex items-center gap-2.5 text-sm font-bold font-poppins px-7 py-3.5 rounded-full transition-all duration-300 group"
              style={{
                background: "linear-gradient(135deg, #FF7625, #FF9A5C)",
                color: "#FFFFFF",
                boxShadow: "0 0 28px rgba(255,118,37,0.4)",
              }}
            >
              <Mail className="w-4 h-4" />
              Email Our Engineers
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="tel:+12125550190"
              className="inline-flex items-center gap-2.5 text-sm font-bold font-poppins px-7 py-3.5 rounded-full border text-white hover:bg-white/5 transition-all duration-300"
              style={{ borderColor: "rgba(255,255,255,0.15)" }}
            >
              <Phone className="w-4 h-4" />
              +1 (212) 555-0190
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
