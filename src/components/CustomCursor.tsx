"use client";

import React, { useEffect, useState } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trailingPos, setTrailingPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Disable custom cursor on mobile / touch devices
    if (
      typeof window !== "undefined" &&
      (window.matchMedia("(pointer: coarse)").matches ||
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0)
    ) {
      setIsTouchDevice(true);
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      // Check if target is clickable
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "BUTTON" ||
          target.tagName === "A" ||
          target.closest("button") ||
          target.closest("a") ||
          target.getAttribute("role") === "button" ||
          target.classList.contains("cursor-pointer"))
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const onMouseDown = () => setIsClicked(true);
    const onMouseUp = () => setIsClicked(false);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, []);

  // Smooth lerp trail loop
  useEffect(() => {
    if (!mounted || isTouchDevice) return;
    let animationFrameId: number;

    const followMouse = () => {
      setTrailingPos((prev) => ({
        x: prev.x + (position.x - prev.x) * 0.18,
        y: prev.y + (position.y - prev.y) * 0.18,
      }));
      animationFrameId = requestAnimationFrame(followMouse);
    };

    animationFrameId = requestAnimationFrame(followMouse);
    return () => cancelAnimationFrame(animationFrameId);
  }, [position, mounted, isTouchDevice]);

  if (!mounted || isTouchDevice) return null;

  return (
    <div className="hidden md:block">
      {/* ── Central Sharp Pointer Dot ──────────────────────────── */}
      <div
        className="fixed top-0 left-0 w-3 h-3 rounded-full bg-[#FF7625] pointer-events-none z-[9999] transform -translate-x-1/2 -translate-y-1/2 shadow-[0_0_12px_#FF7625]"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          scale: isClicked ? 0.6 : isHovered ? 1.4 : 1,
          transition: "scale 0.15s ease-out",
        }}
      />

      {/* ── Smooth Trailing Outer Ring ────────────────────────── */}
      <div
        className="fixed top-0 left-0 w-9 h-9 rounded-full border-2 pointer-events-none z-[9998] transform -translate-x-1/2 -translate-y-1/2 backdrop-blur-[1px]"
        style={{
          left: `${trailingPos.x}px`,
          top: `${trailingPos.y}px`,
          borderColor: isHovered ? "#FF7625" : "rgba(255, 118, 37, 0.45)",
          background: isHovered ? "rgba(255, 118, 37, 0.15)" : "transparent",
          transform: `translate(-50%, -50%) scale(${isClicked ? 0.7 : isHovered ? 1.7 : 1})`,
          boxShadow: isHovered ? "0 0 24px rgba(255, 118, 37, 0.4)" : "none",
          transition: "transform 0.2s ease-out, background 0.2s ease, border-color 0.2s ease",
        }}
      />
    </div>
  );
}
