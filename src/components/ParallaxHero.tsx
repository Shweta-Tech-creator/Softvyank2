"use client";

import React, { useEffect, useRef, useCallback, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Zap,
  Terminal,
  Play,
  CheckCircle2,
  Code2,
  Server,
  Cpu,
  Globe,
  Smartphone,
  ChevronRight,
} from "lucide-react";

export default function ParallaxHero({ children }: { children?: React.ReactNode }) {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerSectionRef = useRef<HTMLDivElement>(null);
  const contentWrapRef = useRef<HTMLDivElement>(null);

  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [activeStack, setActiveStack] = useState<"all" | "web" | "mobile" | "cloud" | "ai">("all");
  const [commandText, setCommandText] = useState("$ softvyank init --stack=enterprise-fullstack");
  const [selectedPill, setSelectedPill] = useState<string | null>(null);

  const wordsList = [
    { text: "Code", color: "#FF7625" },
    { text: "Build", color: "#FF9A5C" },
    { text: "Create", color: "#FF8C42" },
    { text: "Design", color: "#E56A10" },
    { text: "Scale", color: "#FF7625" },
  ];
  const [wordIndex, setWordIndex] = useState(0);
  const [wordFade, setWordFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordFade(false);
      setTimeout(() => {
        setWordIndex((prev) => (prev + 1) % wordsList.length);
        setWordFade(true);
      }, 200);
    }, 2200);
    return () => clearInterval(interval);
  }, [wordsList.length]);

  const parallaxHeight = useCallback(() => {
    if (!headerRef.current || !headerSectionRef.current || !contentWrapRef.current) return;

    const scrollTop = window.scrollY;
    const headerSectionHeight = headerSectionRef.current.offsetHeight;

    contentWrapRef.current.style.marginTop = `${headerSectionHeight}px`;
    const newHeight = Math.max(0, headerSectionHeight - scrollTop);
    headerRef.current.style.height = `${newHeight}px`;
  }, []);

  useEffect(() => {
    parallaxHeight();
    window.addEventListener("scroll", parallaxHeight, { passive: true });
    window.addEventListener("resize", parallaxHeight, { passive: true });
    return () => {
      window.removeEventListener("scroll", parallaxHeight);
      window.removeEventListener("resize", parallaxHeight);
    };
  }, [parallaxHeight]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!headerRef.current) return;
    const rect = headerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const stackDetails = {
    all: {
      badge: "Enterprise Fullstack Ecosystem",
      headline: "Forward-Thinking Enterprises",
      sub: "Softvyank builds high-performance web ecosystems, native mobile apps, and secure cloud engines — customized to scale and automate your operations.",
      cmd: "$ softvyank init --stack=enterprise-fullstack",
    },
    web: {
      badge: "Sub-Second Headless Web Portals",
      headline: "High-Performance Web Platforms",
      sub: "Headless Next.js 16 frameworks powered by GraphQL, TypeScript strict compilation, and global multi-region edge caching.",
      cmd: "$ softvyank create web-portal --engine=next16 --strict",
    },
    mobile: {
      badge: "120Hz Cross-Platform Mobile",
      headline: "Native iOS & Android Ecosystems",
      sub: "Local-first React Native and Swift applications featuring biometric hardware encryption and offline database sync.",
      cmd: "$ softvyank create mobile-app --platform=universal",
    },
    cloud: {
      badge: "Multi-Region Distributed Infra",
      headline: "Kubernetes & Cloud Infrastructure",
      sub: "Terraform Infrastructure as Code configurations automating load balancing, Docker containerization, and zero-downtime CI/CD.",
      cmd: "$ softvyank deploy cluster --region=multi-global",
    },
    ai: {
      badge: "Vector Search & AI Inferences",
      headline: "Automated ML & AI Pipeline Engines",
      sub: "FastAPI vector database embedding pipelines delivering real-time LLM inferences and route optimization algorithms.",
      cmd: "$ softvyank launch ai-pipeline --model=fastapi-vector",
    },
  };

  const currentStack = stackDetails[activeStack];

  return (
    <>
      {/* ── Fixed Parallax Header ──────────────────────────────── */}
      <div
        ref={headerRef}
        onMouseMove={handleMouseMove}
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          width: "100%",
          backgroundImage: "url('/hero-bg.jpg')",
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          overflow: "hidden",
          zIndex: 1,
        }}
      >
        {/* Dark navy overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, rgba(58,58,58,0.85) 0%, rgba(26,26,26,0.78) 60%, rgba(255,118,37,0.15) 100%)",
          }}
        />

        {/* Interactive Mouse Spotlight Glowing Aura */}
        <div
          style={{
            position: "absolute",
            left: `${mousePos.x}%`,
            top: `${mousePos.y}%`,
            width: "500px",
            height: "500px",
            transform: "translate(-50%, -50%)",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(255,118,37,0.22) 0%, rgba(255,154,92,0.08) 40%, transparent 70%)",
            pointerEvents: "none",
            transition: "left 0.15s ease-out, top 0.15s ease-out",
          }}
        />

        {/* Ambient Glow Blobs */}
        <div
          style={{
            position: "absolute",
            top: "-80px",
            right: "10%",
            width: "380px",
            height: "380px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(255,118,37,0.18) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-60px",
            left: "5%",
            width: "280px",
            height: "280px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(139,139,139,0.22) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        {/* Header Content Section */}
        <div
          ref={headerSectionRef}
          style={{
            position: "relative",
            padding: "13% 24px 8%",
            maxWidth: "960px",
            marginLeft: "auto",
            marginRight: "auto",
            color: "white",
            textAlign: "center",
            fontFamily: "'Poppins', 'Inter', system-ui, sans-serif",
          }}
        >
          {/* Live Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(255,118,37,0.15)",
              border: "1px solid rgba(255,118,37,0.35)",
              borderRadius: "9999px",
              padding: "6px 18px",
              marginBottom: "20px",
              backdropFilter: "blur(8px)",
              boxShadow: "0 0 20px rgba(255,118,37,0.2)",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#FF7625",
                display: "inline-block",
                animation: "ping 1.5s cubic-bezier(0,0,0.2,1) infinite",
              }}
            />
            <span
              style={{
                fontSize: "11px",
                fontWeight: 700,
                color: "#FF7625",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              {currentStack.badge}
            </span>
          </div>

          {/* Interactive Stack Selector Pills */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              marginBottom: "28px",
              flexWrap: "wrap",
            }}
          >
            {[
              { id: "all", label: "Fullstack", icon: <Sparkles size={12} /> },
              { id: "web", label: "Web Apps", icon: <Globe size={12} /> },
              { id: "mobile", label: "Mobile", icon: <Smartphone size={12} /> },
              { id: "cloud", label: "Cloud Infra", icon: <Server size={12} /> },
              { id: "ai", label: "AI Engines", icon: <Cpu size={12} /> },
            ].map((st) => {
              const isSelected = activeStack === st.id;
              return (
                <button
                  key={st.id}
                  onClick={() => {
                    setActiveStack(st.id as any);
                    setCommandText(stackDetails[st.id as keyof typeof stackDetails].cmd);
                  }}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "6px 14px",
                    borderRadius: "12px",
                    fontSize: "11px",
                    fontWeight: 700,
                    cursor: "pointer",
                    transition: "all 0.25s ease",
                    background: isSelected ? "#FF7625" : "rgba(255,255,255,0.08)",
                    color: isSelected ? "#3A3A3A" : "rgba(255,255,255,0.85)",
                    border: isSelected ? "1px solid #FF7625" : "1px solid rgba(255,255,255,0.18)",
                    transform: isSelected ? "scale(1.05)" : "scale(1)",
                    boxShadow: isSelected ? "0 0 16px rgba(255,118,37,0.4)" : "none",
                  }}
                >
                  {st.icon}
                  {st.label}
                </button>
              );
            })}
          </div>

          {/* Main Headline with Smooth In-Place Word Rotator */}
          <h1
            style={{
              fontSize: "clamp(2rem, 5vw, 3.6rem)",
              fontWeight: 800,
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              margin: "0 0 18px",
              textShadow: "0 2px 20px rgba(0,0,0,0.5)",
              transition: "all 0.3s ease",
            }}
          >
            Pioneering Tech Infrastructure to{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #FF7625, #FF9A5C, #FF8C42)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                opacity: wordFade ? 1 : 0,
                transform: wordFade ? "translateY(0px) scale(1)" : "translateY(-6px) scale(0.95)",
                transition: "opacity 0.25s ease, transform 0.25s ease",
                display: "inline-block",
                fontWeight: 900,
                filter: "drop-shadow(0 0 15px rgba(255, 118, 37, 0.45))",
              }}
              className="mx-1"
            >
              {wordsList[wordIndex].text}
            </span>{" "}
            for{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #FF7625, #FF9A5C, #FF7625)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {currentStack.headline}
            </span>
          </h1>

          <p
            style={{
              fontSize: "clamp(0.95rem, 1.8vw, 1.15rem)",
              lineHeight: 1.7,
              color: "rgba(200,200,200,0.9)",
              maxWidth: "680px",
              margin: "0 auto 32px",
              textShadow: "0 1px 8px rgba(0,0,0,0.4)",
              transition: "all 0.3s ease",
            }}
          >
            {currentStack.sub}
          </p>

          {/* Interactive Command Terminal Prompt */}
          <div
            style={{
              maxWidth: "520px",
              margin: "0 auto 36px",
              background: "rgba(20,20,20,0.75)",
              border: "1px solid rgba(255,118,37,0.3)",
              borderRadius: "14px",
              padding: "10px 16px",
              backdropFilter: "blur(12px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "between",
              gap: "12px",
              boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexGrow: 1, fontFamily: "monospace", fontSize: "12px", color: "#FF7625" }}>
              <Terminal size={14} style={{ color: "#FF7625" }} />
              <span style={{ color: "rgba(255,255,255,0.9)" }}>{commandText}</span>
            </div>
            <span style={{ fontSize: "10px", fontFamily: "monospace", color: "#10B981", padding: "2px 8px", borderRadius: "6px", background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.3)" }}>
              READY
            </span>
          </div>

          {/* CTA Buttons */}
          <div
            style={{
              display: "flex",
              gap: "16px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link
              href="/contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "linear-gradient(135deg, #FF7625, #FF9A5C)",
                color: "#3A3A3A",
                fontWeight: 700,
                fontSize: "14px",
                padding: "14px 32px",
                borderRadius: "9999px",
                textDecoration: "none",
                boxShadow: "0 4px 24px rgba(255,118,37,0.45)",
                transition: "all 0.3s ease",
              }}
            >
              Consult Our Architects
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/services"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "rgba(255,255,255,0.1)",
                color: "white",
                fontWeight: 600,
                fontSize: "14px",
                padding: "14px 32px",
                borderRadius: "9999px",
                textDecoration: "none",
                border: "1px solid rgba(255,255,255,0.25)",
                backdropFilter: "blur(8px)",
                transition: "all 0.3s ease",
              }}
            >
              View Solutions
            </Link>
          </div>

          {/* Feature Pills Row (Clickable Interactive Badges) */}
          <div
            style={{
              display: "flex",
              gap: "12px",
              justifyContent: "center",
              flexWrap: "wrap",
              marginTop: "44px",
            }}
          >
            {[
              { id: "speed", icon: <Sparkles size={14} />, label: "Sub-second Speed", detail: "Scoring 99/100 Core Web Vitals" },
              { id: "sec", icon: <ShieldCheck size={14} />, label: "Enterprise Security", detail: "SOC2 & AES-256 Vault Encryption" },
              { id: "sla", icon: <Zap size={14} />, label: "99.99% Uptime SLA", detail: "Multi-Region Distributed Failover" },
            ].map((item) => {
              const isSelected = selectedPill === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedPill(isSelected ? null : item.id)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    background: isSelected ? "rgba(255,118,37,0.2)" : "rgba(58,58,58,0.65)",
                    border: isSelected ? "1px solid #FF7625" : "1px solid rgba(255,118,37,0.25)",
                    borderRadius: "9999px",
                    padding: "8px 18px",
                    fontSize: "12px",
                    color: "rgba(200,200,200,0.95)",
                    backdropFilter: "blur(8px)",
                    cursor: "pointer",
                    transition: "all 0.25s ease",
                    transform: isSelected ? "scale(1.05)" : "scale(1)",
                  }}
                >
                  <span style={{ color: "#FF7625" }}>{item.icon}</span>
                  {item.label}
                  {isSelected && (
                    <span style={{ marginLeft: "4px", fontSize: "10px", color: "#10B981", fontWeight: 700 }}>
                      ({item.detail})
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Scroll hint */}
          <div
            style={{
              marginTop: "48px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "8px",
              opacity: 0.7,
            }}
          >
            <span style={{ fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "#FF7625" }}>
              Scroll to explore
            </span>
            <div
              style={{
                width: "1px",
                height: "36px",
                background: "linear-gradient(to bottom, #FF7625, transparent)",
                animation: "scrollLine 1.8s ease-in-out infinite",
              }}
            />
          </div>
        </div>
      </div>

      {/* ── Content section — pushed below by marginTop via JS ─── */}
      <div
        ref={contentWrapRef}
        style={{ position: "relative", backgroundColor: "#FFFFFF", zIndex: 2 }}
      >
        {children}
      </div>

      {/* Inline keyframes */}
      <style>{`
        @keyframes ping {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.4); opacity: 0.5; }
        }
        @keyframes scrollLine {
          0% { transform: scaleY(0); transform-origin: top; opacity: 0; }
          50% { transform: scaleY(1); transform-origin: top; opacity: 1; }
          100% { transform: scaleY(1); transform-origin: bottom; opacity: 0; }
        }
      `}</style>
    </>
  );
}
