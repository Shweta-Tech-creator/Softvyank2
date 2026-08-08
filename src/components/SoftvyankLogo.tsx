"use client";

import React, { useState, useEffect } from "react";

interface SoftvyankLogoProps {
  variant?: "color" | "mono";
  className?: string;
  animateTrigger?: number;
  onHoverAnimate?: boolean;
  showText?: boolean;
}

export default function SoftvyankLogo({
  variant = "color",
  className = "w-auto h-12",
  animateTrigger = 0,
  onHoverAnimate = true,
  showText = true,
}: SoftvyankLogoProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [key, setKey] = useState(0);

  useEffect(() => {
    if (animateTrigger > 0) {
      triggerAnimation();
    }
  }, [animateTrigger]);

  const triggerAnimation = () => {
    setIsAnimating(true);
    setKey((prev) => prev + 1);
    const timer = setTimeout(() => {
      setIsAnimating(false);
    }, 1500);
    return () => clearTimeout(timer);
  };

  const handleMouseEnter = () => {
    if (onHoverAnimate && !isAnimating) {
      triggerAnimation();
    }
  };

  const isMono = variant === "mono";

  return (
    <div
      className={`inline-flex items-center cursor-pointer select-none group ${className}`}
      onMouseEnter={handleMouseEnter}
      title="Softvyank Logo"
    >
      <svg
        key={key}
        className={`NavLogo ${isMono ? "NavLogo--mono" : "NavLogo--color"} overflow-visible h-full w-auto transition-transform duration-300 group-hover:scale-[1.02]`}
        viewBox="0 0 1920 446"
        xmlns="http://www.w3.org/2000/svg"
        xmlnsXlink="http://www.w3.org/1999/xlink"
        style={{ height: "100%", width: "auto" }}
      >
        <defs>
          <linearGradient
            x1="72.27%"
            y1="39.15%"
            x2="-4.6%"
            y2="39.15%"
            id={`NavLogo-linearGradient-1-${variant}`}
          >
            <stop stopColor={isMono ? "#334155" : "#517F96"} offset="0%" />
            <stop stopColor={isMono ? "#1e293b" : "#466D81"} offset="100%" />
          </linearGradient>
          <linearGradient
            x1="62.42%"
            y1="36.04%"
            x2="50%"
            y2="62.3%"
            id={`NavLogo-linearGradient-2-${variant}`}
          >
            <stop stopColor={isMono ? "#FFFFFF" : "#09DFF3"} offset="0%" />
            <stop stopColor={isMono ? "#E2E8F0" : "#44BEFF"} offset="100%" />
          </linearGradient>
          <linearGradient
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
            id={`TextGradient-${variant}`}
          >
            <stop stopColor={isMono ? "#FFFFFF" : "#00263A"} offset="0%" />
            <stop stopColor={isMono ? "#FFFFFF" : "#09DFF3"} offset="100%" />
          </linearGradient>
        </defs>

        <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
          <g transform="translate(10, 2)">
            {/* Softvyank Ribbon 3D Mark */}
            <g className="NavLogo-iconGroup">
              {/* Top Layer */}
              <path
                className={`NavLogo-piece ${isAnimating ? "animate-logo-piece" : ""}`}
                d="M0,90 L150,0 L300,90 L300,170 L150,80 L0,170 L0,90 Z"
                stroke={isMono ? "#FFFFFF" : "#5889A2"}
                strokeWidth="8"
                fill={isMono ? "#FFFFFF" : "#5889A2"}
              />
              {/* Bottom Inverted Layer */}
              <path
                className={`NavLogo-piece ${isAnimating ? "animate-logo-piece" : ""}`}
                d="M0,362 L150,272 L300,362 L300,442 L150,352 L0,442 L0,362 Z"
                stroke={isMono ? "#94A3B8" : "#5889A2"}
                strokeWidth="8"
                fill={isMono ? "#94A3B8" : "#5889A2"}
                transform="translate(150.000000, 357.000000) scale(1, -1) translate(-150.000000, -357.000000)"
              />
              {/* Top Shadow */}
              <path
                className={`NavLogo-shadow ${isAnimating ? "animate-logo-shadow" : ""}`}
                d="M0,90 L100,110 L0,170 L0,90 Z"
                fill={`url(#NavLogo-linearGradient-1-${variant})`}
              />
              {/* Bottom Shadow */}
              <path
                className={`NavLogo-shadow ${isAnimating ? "animate-logo-shadow" : ""}`}
                d="M200,272 L300,292 L200,352 L200,272 Z"
                fill={`url(#NavLogo-linearGradient-1-${variant})`}
                transform="translate(250.000000, 312.000000) scale(-1, -1) translate(-250.000000, -312.000000)"
              />
              {/* Vibrant Middle Ribbon */}
              <path
                className={`NavLogo-piece ${isAnimating ? "animate-logo-piece" : ""}`}
                d="M0,91 L150,181 L300,271 L300,351 L150,261 L0,171 L0,91 Z"
                stroke={`url(#NavLogo-linearGradient-2-${variant})`}
                strokeWidth="8"
                fill={`url(#NavLogo-linearGradient-2-${variant})`}
              />
            </g>

            {/* Softvyank Typography */}
            {showText && (
              <g
                className={`NavLogo-name ${isAnimating ? "animate-logo-name" : ""}`}
                transform="translate(380, 275)"
              >
                <text
                  x="0"
                  y="0"
                  fill={isMono ? "#FFFFFF" : "url(#NavLogo-linearGradient-2-color)"}
                  fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Poppins', 'Inter', sans-serif"
                  fontSize="210"
                  fontWeight="900"
                  letterSpacing="4"
                  style={{ textTransform: "uppercase" }}
                >
                  <tspan fill={isMono ? "#FFFFFF" : "#00263A"}>SOFT</tspan>
                  <tspan fill={isMono ? "#38BDF8" : "#09DFF3"}>V</tspan>
                  <tspan fill={isMono ? "#FFFFFF" : "#40C8F9"}>YANK</tspan>
                </text>
              </g>
            )}
          </g>
        </g>
      </svg>
    </div>
  );
}
