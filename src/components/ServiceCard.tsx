"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Globe, Smartphone, Compass, HelpCircle, Sparkles } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  iconName: string;
  href: string;
}

const iconMap: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  Globe: Globe,
  Smartphone: Smartphone,
  Compass: Compass,
};

export default function ServiceCard({
  title,
  description,
  iconName,
  href,
}: ServiceCardProps) {
  const LucideIcon = iconMap[iconName] || HelpCircle;

  return (
    <Link
      href={href}
      className="group relative rounded-3xl p-8 flex flex-col justify-between min-h-[300px] transition-all duration-500 transform hover:-translate-y-2 overflow-hidden shadow-soft hover:shadow-2xl"
      style={{
        background: "rgba(255, 255, 255, 0.88)",
        border: "1.5px solid rgba(139, 139, 139, 0.18)",
        backdropFilter: "blur(16px)",
      }}
    >
      {/* Background Hover Accent Gradient */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-[#FF7625]/10 via-transparent to-[#3A3A3A]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10"
      />

      {/* Top Border Glow Line on Hover */}
      <div
        className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#FF7625] via-[#FF9A5C] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      />

      <div>
        {/* Top Header Row */}
        <div className="flex items-center justify-between mb-6">
          <div
            className="w-14 h-14 flex items-center justify-center rounded-2xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-sm"
            style={{
              background: "rgba(255, 118, 37, 0.12)",
              border: "1px solid rgba(255, 118, 37, 0.28)",
            }}
          >
            <LucideIcon
              className="w-7 h-7 transition-colors duration-300 group-hover:text-[#FF7625]"
              style={{ color: "#3A3A3A" }}
            />
          </div>

          <span
            className="text-[11px] font-bold font-mono tracking-wider px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background: "rgba(58, 58, 58, 0.06)",
              color: "#3A3A3A",
            }}
          >
            Enterprise Grade
          </span>
        </div>

        {/* Title & Description */}
        <h3
          className="text-2xl font-extrabold font-poppins mb-3 transition-colors duration-300 group-hover:text-[#FF7625]"
          style={{ color: "#3A3A3A" }}
        >
          {title}
        </h3>
        <p
          className="text-sm leading-relaxed font-inter transition-colors duration-300"
          style={{ color: "#6B6B6B" }}
        >
          {description}
        </p>
      </div>

      {/* Bottom CTA Link */}
      <div
        className="flex items-center text-sm font-bold mt-8 pt-4 border-t transition-colors duration-300 justify-between"
        style={{
          borderColor: "rgba(139, 139, 139, 0.12)",
          color: "#3A3A3A",
        }}
      >
        <span className="group-hover:text-[#FF7625] transition-colors flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#FF7625]" />
          Explore Solution
        </span>
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 group-hover:bg-[#3A3A3A] group-hover:text-white"
          style={{ background: "rgba(255, 118, 37, 0.1)" }}
        >
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </div>
      </div>
    </Link>
  );
}
