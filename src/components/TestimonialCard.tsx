"use client";

import React from "react";
import { Quote, Star, CheckCircle2 } from "lucide-react";

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export default function TestimonialCard({
  quote,
  author,
  role,
  company,
}: TestimonialCardProps) {
  // Brand avatar colors
  const colors = [
    { bg: "rgba(255, 118, 37,0.15)", text: "#FF7625", border: "rgba(255, 118, 37,0.3)" },
    { bg: "rgba(255, 154, 92,0.15)", text: "#FF9A5C", border: "rgba(255, 154, 92,0.3)" },
    { bg: "rgba(139,92,246,0.15)", text: "#8B5CF6", border: "rgba(139,92,246,0.3)" },
  ];

  const charCodeSum = author.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const colorIndex = charCodeSum % colors.length;
  const avatarInitials = author
    .split(" ")
    .map((name) => name[0])
    .join("")
    .slice(0, 2);

  return (
    <div
      className="group relative p-8 rounded-3xl transition-all duration-500 transform hover:-translate-y-2 flex flex-col justify-between overflow-hidden shadow-soft hover:shadow-2xl"
      style={{
        background: "rgba(255, 255, 255, 0.88)",
        border: "1.5px solid rgba(139, 139, 139, 0.18)",
        backdropFilter: "blur(16px)",
      }}
    >
      {/* Top Border Glow Accent */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#FF7625] via-[#FF9A5C] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Decorative Quote Icon Background */}
      <div className="absolute top-6 right-8 text-[#FF7625]/15 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
        <Quote className="w-14 h-14" />
      </div>

      <div className="relative">
        {/* Star Rating Row */}
        <div className="flex items-center space-x-1 mb-6">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className="w-4 h-4 fill-amber-400 text-amber-400 drop-shadow-sm"
            />
          ))}
          <span className="text-xs font-mono font-bold text-[#3A3A3A] ml-2">5.0</span>
        </div>

        {/* Quote Text */}
        <p className="text-base font-inter leading-relaxed italic text-[#3A3A3A] mb-8 pr-4">
          &ldquo;{quote}&rdquo;
        </p>
      </div>

      {/* Author Row */}
      <div className="flex items-center justify-between pt-6 border-t border-gray-100/80">
        <div className="flex items-center space-x-4">
          {/* Avatar Ring */}
          <div
            className="w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm tracking-wider font-poppins shadow-sm"
            style={{
              background: colors[colorIndex].bg,
              color: colors[colorIndex].text,
              border: `1.5px solid ${colors[colorIndex].border}`,
            }}
          >
            {avatarInitials}
          </div>
          <div className="font-inter">
            <h4 className="text-sm font-extrabold text-[#3A3A3A] flex items-center gap-1">
              {author}
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            </h4>
            <p className="text-xs text-[#6B6B6B]">
              {role}, <span className="font-semibold text-[#3A3A3A]">{company}</span>
            </p>
          </div>
        </div>

        <span
          className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
          style={{
            background: "rgba(16, 185, 129, 0.1)",
            color: "#10B981",
            border: "1px solid rgba(16, 185, 129, 0.25)",
          }}
        >
          Verified Client
        </span>
      </div>
    </div>
  );
}
