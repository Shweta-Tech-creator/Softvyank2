"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Sparkles, Users, Star, MessageSquare, Code2, Globe } from "lucide-react";

export default function SocialCommunityBar() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const socialPlatforms = [
    {
      name: "LinkedIn",
      handle: "@softvyank-official",
      metric: "14.2k Engineers",
      color: "#0A66C2",
      bgGradient: "from-[#0A66C2]/15 to-[#0A66C2]/5",
      border: "rgba(10, 102, 194, 0.3)",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
        </svg>
      ),
      href: "https://linkedin.com",
    },
    {
      name: "GitHub",
      handle: "softvyank-labs",
      metric: "3.8k Stars",
      color: "#2DBA4E",
      bgGradient: "from-[#2DBA4E]/15 to-[#2DBA4E]/5",
      border: "rgba(45, 186, 78, 0.3)",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
        </svg>
      ),
      href: "https://github.com",
    },
    {
      name: "Twitter / X",
      handle: "@softvyank_tech",
      metric: "28.5k Followers",
      color: "#1DA1F2",
      bgGradient: "from-[#1DA1F2]/15 to-[#1DA1F2]/5",
      border: "rgba(29, 161, 242, 0.3)",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ),
      href: "https://x.com",
    },
    {
      name: "Discord",
      handle: "Softvyank Dev Club",
      metric: "6.4k Online",
      color: "#5865F2",
      bgGradient: "from-[#5865F2]/15 to-[#5865F2]/5",
      border: "rgba(88, 101, 242, 0.3)",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
        </svg>
      ),
      href: "https://discord.com",
    },
    {
      name: "Dribbble",
      handle: "softvyank_design",
      metric: "95+ UI Kits",
      color: "#EA4C89",
      bgGradient: "from-[#EA4C89]/15 to-[#EA4C89]/5",
      border: "rgba(234, 76, 137, 0.3)",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12 2a10 10 0 0 0-10 10 10 10 0 0 0 10 10 10 10 0 0 0 10-10A10 10 0 0 0 12 2zm6.75 7.64a8.4 8.4 0 0 1-3.47 3.32 23.3 23.3 0 0 1-2.52-5.18 8.48 8.48 0 0 1 5.99 1.86zm-7.23-5.9a8.45 8.45 0 0 1 4.7 1.48 24.6 24.6 0 0 0-2.42 5C12.8 7.37 11.23 5.48 11.52 3.74zM9.8 4.22c-.22 1.84 1.38 3.86 2.37 6.1a15.7 15.7 0 0 1-6.19 1.25 8.46 8.46 0 0 1 3.82-7.35zM3.56 12.8a14.2 14.2 0 0 0 5.6-1.12 25.1 25.1 0 0 0 2.65 5.5A8.47 8.47 0 0 1 3.56 12.8zm9.92 7.63a8.45 8.45 0 0 1-3.66-1.32 23.7 23.7 0 0 1-2.6-5.38 17.2 17.2 0 0 0 6.64-1.33 22.8 22.8 0 0 1 2.38 6.55 8.48 8.48 0 0 1-2.76 1.48z"/>
        </svg>
      ),
      href: "https://dribbble.com",
    },
    {
      name: "YouTube",
      handle: "Softvyank Tech",
      metric: "120+ Tech Talks",
      color: "#FF0000",
      bgGradient: "from-[#FF0000]/15 to-[#FF0000]/5",
      border: "rgba(255, 0, 0, 0.3)",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      ),
      href: "https://youtube.com",
    },
  ];

  const handleCopyLink = (index: number, name: string) => {
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-8 space-y-10">
      {/* Header Badge */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full"
          style={{
            color: "#3A3A3A",
            background: "rgba(255, 118, 37, 0.12)",
            border: "1px solid rgba(255, 118, 37, 0.28)",
          }}
        >
          <Sparkles className="w-3.5 h-3.5" style={{ color: "#FF7625" }} />
          Join Our Engineering Community
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold font-poppins text-[#3A3A3A] leading-tight">
          Connect across our global developer hubs
        </h2>
        <p className="text-sm font-inter text-[#6B6B6B]">
          Explore open-source repos, architectural design kits, tech keynotes, and live dev discussions.
        </p>
      </div>

      {/* Grid of Colorful Interactive Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {socialPlatforms.map((platform, idx) => (
          <a
            key={platform.name}
            href={platform.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative rounded-3xl p-6 transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col justify-between overflow-hidden shadow-soft hover:shadow-xl"
            style={{
              background: "rgba(255, 255, 255, 0.88)",
              border: `1.5px solid ${platform.border}`,
              backdropFilter: "blur(12px)",
            }}
          >
            {/* Ambient Background Gradient Glow on hover */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${platform.bgGradient} opacity-40 group-hover:opacity-100 transition-opacity duration-300 -z-10`}
            />

            <div>
              <div className="flex items-center justify-between mb-4">
                {/* Brand Icon */}
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-sm"
                  style={{
                    background: `${platform.color}1A`,
                    color: platform.color,
                    border: `1px solid ${platform.color}40`,
                  }}
                >
                  {platform.icon}
                </div>

                {/* Follower / Metric Pill */}
                <span
                  className="text-xs font-bold font-poppins px-3 py-1 rounded-full shadow-sm"
                  style={{
                    background: `${platform.color}15`,
                    color: platform.color,
                    border: `1px solid ${platform.color}30`,
                  }}
                >
                  {platform.metric}
                </span>
              </div>

              {/* Title & Handle */}
              <h3 className="text-xl font-bold font-poppins text-[#3A3A3A] group-hover:text-black transition-colors flex items-center gap-1.5">
                {platform.name}
                <ArrowUpRight
                  className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  style={{ color: platform.color }}
                />
              </h3>
              <p className="text-xs font-mono font-medium text-[#6B6B6B] mt-1">
                {platform.handle}
              </p>
            </div>

            {/* Bottom Action Footer */}
            <div className="pt-6 mt-4 border-t border-gray-100/80 flex items-center justify-between text-xs font-semibold text-[#3A3A3A]">
              <span className="group-hover:underline flex items-center gap-1">
                Visit Community Hub
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  navigator.clipboard.writeText(platform.handle);
                  handleCopyLink(idx, platform.name);
                }}
                className="px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all hover:scale-105 active:scale-95"
                style={{
                  background: copiedIndex === idx ? "#10B981" : "rgba(58, 58, 58, 0.06)",
                  color: copiedIndex === idx ? "#ffffff" : "#3A3A3A",
                }}
              >
                {copiedIndex === idx ? "Handle Copied!" : "Copy Handle"}
              </button>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
