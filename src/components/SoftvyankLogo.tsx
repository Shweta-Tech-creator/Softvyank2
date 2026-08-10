"use client";
import React from "react";

interface SoftvyankLogoProps {
  variant?: "color" | "mono";
  className?: string;
  animateTrigger?: number;
  onHoverAnimate?: boolean;
  showText?: boolean;
}

export default function SoftvyankLogo({
  variant = "color", 
  className = "h-14 md:h-16 w-auto",
  animateTrigger = 0,
  onHoverAnimate = true,
}: SoftvyankLogoProps) {
  // Add a soft white glow (spark) behind the logo ONLY on dark backgrounds (mono variant)
  // This ensures the dark grey text remains legible on dark backgrounds without using a hard white box or altering the logo's original colors.
  const style: React.CSSProperties = variant === "mono" 
    ? { filter: "drop-shadow(0px 0px 12px rgba(255, 255, 255, 0.45))" }
    : {};

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo-final-transparent.png"
      alt="Softvyank"
      className={`block object-contain transition-transform duration-300 hover:scale-[1.03] ${className}`}
      style={style}
      draggable={false}
    />
  );
}
