"use client";

import React, { useState, useEffect } from "react";

interface SoftvyankIntroProps {
  onComplete?: () => void;
  forceShow?: boolean;
  onClose?: () => void;
}

export default function SoftvyankIntro({
  onComplete,
  forceShow = false,
  onClose,
}: SoftvyankIntroProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    // Auto finish after 4.5 seconds animation completes
    const autoFinishTimer = setTimeout(() => {
      handleComplete();
    }, 4500);

    return () => {
      clearTimeout(autoFinishTimer);
    };
  }, []);

  const handleComplete = () => {
    setIsFading(true);
    setTimeout(() => {
      setIsVisible(false);
      if (onComplete) onComplete();
      if (onClose) onClose();
    }, 700);
  };

  if (!isVisible && !forceShow) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-white flex items-center justify-center transition-all duration-700 ${
        isFading ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"
      }`}
    >
      {/* Soft Ambient Background Glow */}
      <div className="absolute w-[600px] h-[600px] bg-cyan-100/40 rounded-full blur-3xl pointer-events-none animate-pulse" />

      {/* Pure SVG Animation Container - Centered horizontally & vertically */}
      <div className="w-full max-w-5xl px-6 flex items-center justify-center">
        <svg
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          xmlnsXlink="http://www.w3.org/1999/xlink"
          viewBox="0 0 1920 446"
          className="bayleyssvg w-full max-w-[850px] h-auto drop-shadow-md mx-auto"
        >
          <defs>
            <linearGradient id="IntroLogo-Gradient1" x1="72.27%" y1="39.15%" x2="-4.6%" y2="39.15%">
              <stop stopColor="#517F96" offset="0%" />
              <stop stopColor="#466D81" offset="100%" />
            </linearGradient>
            <linearGradient id="IntroLogo-Gradient2" x1="62.42%" y1="36.04%" x2="50%" y2="62.3%">
              <stop stopColor="#09DFF3" offset="0%" />
              <stop stopColor="#44BEFF" offset="100%" />
            </linearGradient>
          </defs>

          <g id="bayleys" strokeDasharray="1200 1000" fill="none">
            {/* 3D Ribbon Icon */}
            <g transform="translate(0, 0)">
              {/* Top Piece */}
              <path
                d="M0,90 L150,0 L300,90 L300,170 L150,80 L0,170 L0,90 Z"
                stroke="#5889A2"
                strokeWidth="6"
                fill="#5889A2"
              />
              {/* Bottom Piece */}
              <path
                d="M0,362 L150,272 L300,362 L300,442 L150,352 L0,442 L0,362 Z"
                stroke="#5889A2"
                strokeWidth="6"
                fill="#5889A2"
                transform="translate(150.000000, 357.000000) scale(1, -1) translate(-150.000000, -357.000000)"
              />
              {/* Top Shadow */}
              <path
                d="M0,90 L100,110 L0,170 L0,90 Z"
                fill="url(#IntroLogo-Gradient1)"
              />
              {/* Bottom Shadow */}
              <path
                d="M200,272 L300,292 L200,352 L200,272 Z"
                fill="url(#IntroLogo-Gradient1)"
                transform="translate(250.000000, 312.000000) scale(-1, -1) translate(-250.000000, -312.000000)"
              />
              {/* Middle Vibrant Ribbon */}
              <path
                d="M0,91 L150,181 L300,271 L300,351 L150,261 L0,171 L0,91 Z"
                stroke="url(#IntroLogo-Gradient2)"
                strokeWidth="6"
                fill="url(#IntroLogo-Gradient2)"
              />

              {/* SOFTVYANK Vector Text */}
              <g transform="translate(370, 275)">
                <text
                  x="0"
                  y="0"
                  fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Poppins', 'Inter', sans-serif"
                  fontSize="210"
                  fontWeight="900"
                  letterSpacing="4"
                  style={{ textTransform: "uppercase" }}
                >
                  <tspan fill="#00263A" stroke="#00263A" strokeWidth="2">SOFT</tspan>
                  <tspan fill="#09DFF3" stroke="#09DFF3" strokeWidth="2">V</tspan>
                  <tspan fill="#40C8F9" stroke="#40C8F9" strokeWidth="2">YANK</tspan>
                </text>
              </g>
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
