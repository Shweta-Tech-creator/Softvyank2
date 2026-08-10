"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, TrendingUp, Sparkles, ShieldCheck } from "lucide-react";

interface ProjectCardProps {
  title: string;
  category: string;
  description: string;
  techTags: string[];
  metricLabel: string;
  metricValue: string;
  href: string;
  gradientFrom: string;
  gradientTo: string;
}

export default function ProjectCard({
  title,
  category,
  description,
  techTags,
  metricLabel,
  metricValue,
  href,
  gradientFrom,
  gradientTo,
}: ProjectCardProps) {
  return (
    <Link
      href={href}
      className="group relative block rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 animate-float"
      style={{
        background: "rgba(255, 255, 255, 0.92)",
        border: "1.5px solid rgba(139, 139, 139, 0.2)",
        boxShadow: "0px 10px 40px rgba(58, 58, 58, 0.08)",
        backdropFilter: "blur(16px)",
      }}
    >
      {/* Top Gradient Border Line */}
      <div className="absolute top-0 left-0 right-0 h-[3.5px] bg-gradient-to-r from-[#FF7625] via-[#FF9A5C] to-transparent opacity-90 transition-opacity duration-500 z-10" />

      {/* Visual Canvas Block (CSS Dynamic Live Mockup) */}
      <div
        className={`relative h-64 w-full bg-gradient-to-br ${gradientFrom} ${gradientTo} flex items-center justify-center p-7 overflow-hidden`}
      >
        {/* Continuous Animated Mesh Glow */}
        <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px]" />
        
        {/* Continuous Pulsing Ambient Light Orb */}
        <div className="absolute w-56 h-56 rounded-full bg-white/25 blur-3xl -top-12 -right-12 pointer-events-none animate-pulse" />

        {/* Floating Mockup Window Frame */}
        <div className="relative w-full h-full bg-white/95 rounded-2xl shadow-2xl border border-white/50 p-4 flex flex-col justify-between overflow-hidden transform translate-y-4 group-hover:translate-y-2 transition-transform duration-500">
          
          {/* Header Bar with Continuous Pulsing Live Dot */}
          <div className="flex items-center justify-between border-b pb-2" style={{ borderColor: "rgba(139, 139, 139,0.15)" }}>
            <div className="flex space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </div>
            <div className="flex items-center space-x-1.5 bg-slate-100/80 px-2.5 py-0.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-[9px] font-mono text-[#3A3A3A] font-bold uppercase tracking-wider">
                Softvyank Live System
              </span>
            </div>
          </div>

          {/* Mock Content Dashboard with CONTINUOUS WAVING CHART BARS */}
          <div className="flex-1 py-3 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <div className="w-16 h-2 rounded-full bg-slate-200" />
                <div className="w-28 h-3.5 rounded-full bg-[#3A3A3A]" />
              </div>
              <div className="px-2.5 py-1 rounded-full bg-[#FF7625]/15 border border-[#FF7625]/30 animate-pulse">
                <div className="w-8 h-1.5 rounded-full bg-[#FF7625]" />
              </div>
            </div>

            {/* CONTINUOUS ANIMATED DATA STREAM BARS */}
            <div className="flex items-end justify-between space-x-2 h-16 pt-2">
              <div className="w-full rounded-t-md bg-slate-200 h-[45%] animate-pulse" style={{ animationDuration: "2.1s" }} />
              <div className="w-full rounded-t-md bg-slate-300 h-[75%] animate-pulse" style={{ animationDuration: "1.7s" }} />
              <div className="w-full rounded-t-md bg-[#FF7625]/50 h-[55%] animate-pulse" style={{ animationDuration: "2.4s" }} />
              <div className="w-full rounded-t-md bg-[#FF7625] h-[92%] animate-pulse shadow-md" style={{ animationDuration: "1.4s" }} />
              <div className="w-full rounded-t-md bg-slate-200 h-[40%] animate-pulse" style={{ animationDuration: "2.8s" }} />
            </div>
          </div>
        </div>
      </div>

      {/* Info Content Block */}
      <div className="p-8">
        <div className="flex items-center justify-between mb-4">
          <span
            className="text-xs font-extrabold uppercase tracking-widest px-3 py-1 rounded-full shadow-sm"
            style={{
              color: "#3A3A3A",
              background: "rgba(255, 118, 37, 0.12)",
              border: "1px solid rgba(255, 118, 37, 0.28)",
            }}
          >
            {category}
          </span>

          {/* Continuous Pulsing Metric Badge */}
          <div
            className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold font-mono shadow-sm animate-pulse"
            style={{
              background: "rgba(255, 118, 37, 0.1)",
              color: "#3A3A3A",
              border: "1.5px solid rgba(255, 118, 37, 0.3)",
              animationDuration: "2.5s",
            }}
          >
            <TrendingUp className="w-3.5 h-3.5 text-[#FF7625]" />
            <span className="text-[#6B6B6B] font-normal">{metricLabel}:</span>
            <span className="font-extrabold text-[#3A3A3A]">{metricValue}</span>
          </div>
        </div>

        <h3 className="text-2xl font-extrabold font-poppins text-[#3A3A3A] mb-3 flex items-center justify-between group-hover:text-[#FF7625] transition-colors">
          {title}
          <div className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 group-hover:bg-[#3A3A3A] group-hover:text-white bg-slate-100 text-[#3A3A3A] shadow-sm">
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </h3>

        <p className="text-sm font-inter leading-relaxed text-[#6B6B6B] mb-6">
          {description}
        </p>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-2">
          {techTags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-mono font-semibold px-3 py-1 rounded-lg transition-colors"
              style={{
                color: "#3A3A3A",
                background: "rgba(255, 118, 37, 0.08)",
                border: "1px solid rgba(255, 118, 37, 0.18)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
