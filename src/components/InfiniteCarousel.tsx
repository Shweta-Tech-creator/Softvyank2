"use client";

import React from "react";
import { Cpu, Terminal, Shield, Globe, Database, Layers, Cloud, Sparkles, Box, Layout, GitBranch, Zap } from "lucide-react";

export default function InfiniteCarousel() {
  const logos = [
    { name: "React", Icon: Globe, color: "#61DAFB", bg: "rgba(97, 218, 251, 0.12)", border: "rgba(97, 218, 251, 0.3)" },
    { name: "TypeScript", Icon: Terminal, color: "#3178C6", bg: "rgba(49, 120, 198, 0.12)", border: "rgba(49, 120, 198, 0.3)" },
    { name: "Next.js", Icon: Layers, color: "#3A3A3A", bg: "rgba(58, 58, 58, 0.1)", border: "rgba(58, 58, 58, 0.25)" },
    { name: "Node.js", Icon: Cpu, color: "#339933", bg: "rgba(51, 153, 51, 0.12)", border: "rgba(51, 153, 51, 0.3)" },
    { name: "Python", Icon: Database, color: "#3776AB", bg: "rgba(55, 118, 171, 0.12)", border: "rgba(55, 118, 171, 0.3)" },
    { name: "AWS Cloud", Icon: Cloud, color: "#FF9900", bg: "rgba(255, 153, 0, 0.12)", border: "rgba(255, 153, 0, 0.3)" },
    { name: "Docker", Icon: Box, color: "#2496ED", bg: "rgba(36, 150, 237, 0.12)", border: "rgba(36, 150, 237, 0.3)" },
    { name: "Figma UX", Icon: Layout, color: "#F24E1E", bg: "rgba(242, 78, 30, 0.12)", border: "rgba(242, 78, 30, 0.3)" },
    { name: "GraphQL", Icon: GitBranch, color: "#E535AB", bg: "rgba(229, 53, 171, 0.12)", border: "rgba(229, 53, 171, 0.3)" },
    { name: "Cyber Security", Icon: Shield, color: "#10B981", bg: "rgba(16, 185, 129, 0.12)", border: "rgba(16, 185, 129, 0.3)" },
    { name: "AI Engine", Icon: Sparkles, color: "#EC4899", bg: "rgba(236, 72, 153, 0.12)", border: "rgba(236, 72, 153, 0.3)" },
    { name: "High Speed SLA", Icon: Zap, color: "#FF7625", bg: "rgba(255, 118, 37, 0.15)", border: "rgba(255, 118, 37, 0.35)" },
  ];

  // Triple the items for smooth continuous loop
  const logoItems = [...logos, ...logos, ...logos];

  return (
    <div
      className="relative w-full py-7 overflow-hidden shadow-inner"
      style={{
        background: "linear-gradient(90deg, rgba(255,255,255,0.9) 0%, rgba(240,247,250,0.95) 50%, rgba(255,255,255,0.9) 100%)",
        borderTop: "1px solid rgba(255, 118, 37, 0.2)",
        borderBottom: "1px solid rgba(255, 118, 37, 0.2)",
        backdropFilter: "blur(12px)",
      }}
    >
      {/* Vignette Gradients */}
      <div
        className="absolute inset-y-0 left-0 w-36 z-10 pointer-events-none"
        style={{ background: "linear-gradient(90deg, #FFFFFF 0%, transparent 100%)" }}
      />
      <div
        className="absolute inset-y-0 right-0 w-36 z-10 pointer-events-none"
        style={{ background: "linear-gradient(-90deg, #FFFFFF 0%, transparent 100%)" }}
      />

      {/* Ticker marquee animation */}
      <div className="flex w-max animate-infinite-scroll space-x-12 items-center">
        {logoItems.map((logo, index) => {
          const LogoIcon = logo.Icon;
          return (
            <div
              key={`${logo.name}-${index}`}
              className="flex items-center space-x-3 transition-all duration-300 group cursor-pointer hover:scale-105"
            >
              <div
                className="p-2.5 rounded-2xl transition-all duration-300 shadow-sm group-hover:shadow-md"
                style={{
                  background: logo.bg,
                  border: `1px solid ${logo.border}`,
                  color: logo.color,
                }}
              >
                <LogoIcon className="w-5 h-5 transition-transform group-hover:rotate-6 group-hover:scale-110" />
              </div>
              <span
                className="font-poppins text-sm font-bold tracking-wide uppercase transition-colors"
                style={{ color: "#3A3A3A" }}
              >
                {logo.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
