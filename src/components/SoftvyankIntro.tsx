"use client";
import React, { useEffect, useState } from "react";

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
  const [phase, setPhase] = useState(0); 
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    // Phase 1: Reveal top half (arcs)
    const t1 = setTimeout(() => setPhase(1), 200);   
    // Phase 2: Reveal bottom half (text)
    const t2 = setTimeout(() => setPhase(2), 1200);  
    // Phase 3: Fade out the entire intro screen
    const t3 = setTimeout(() => setPhase(3), 2800);  
    // Phase 4: Unmount component
    const t4 = setTimeout(() => {
      setMounted(false);
      onComplete?.();
      onClose?.();
    }, 3600);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, []);

  const handleSkip = () => {
    setPhase(3);
    setTimeout(() => {
      setMounted(false);
      onComplete?.();
      onClose?.();
    }, 800);
  };

  if (!mounted && !forceShow) return null;

  // We use CSS inset clip-path to animate the reveal of the solid image.
  // inset(top right bottom left)
  // Phase 0: hide top half (by pulling right to 100%), hide bottom half (by pulling bottom to 45%)
  // Phase 1: reveal top half (stroke) by animating right from 100% to 0%
  // Phase 2: reveal bottom half (text) by animating bottom from 45% to 0%
  const getClipPath = () => {
    if (phase === 0) return "inset(0% 100% 45% 0%)";
    if (phase === 1) return "inset(0% 0% 45% 0%)";
    return "inset(0% 0% 0% 0%)";
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "#FFFFFF",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: phase === 3 ? 0 : 1,
        transition: "opacity 800ms ease",
        pointerEvents: phase >= 3 ? "none" : "auto",
      }}
    >
      <div
        style={{
          width: "min(480px, 88vw)",
          clipPath: getClipPath(),
          transition: phase === 1 
            ? "clip-path 1s cubic-bezier(0.4, 0, 0.2, 1)" 
            : "clip-path 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo-final.png"
          alt="Softvyank Intro"
          style={{ 
            width: "100%", 
            height: "auto", 
            display: "block",
            // The image has a white background natively, which perfectly blends with the container's #FFFFFF background.
          }}
          draggable={false}
        />
      </div>

      <button
        onClick={handleSkip}
        aria-label="Skip intro"
        style={{
          position: "absolute",
          bottom: 30,
          right: 30,
          fontSize: 11,
          fontFamily: "monospace",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "#bbb",
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "6px 10px",
        }}
      >
        skip ›
      </button>
    </div>
  );
}