const fs = require('fs');

const svgContent = fs.readFileSync('/Users/swetapopatkadam/Downloads/9Ucu401.svg', 'utf-8');
const paths = [...svgContent.matchAll(/<path d="([^"]+)"/g)].map(m => m[1]);

const arcPaths = [];
const textPaths = [];

for (const p of paths) {
  const match = p.match(/M(\d+)\s+(\d+)/);
  if (match) {
    const py = parseInt(match[2], 10);
    if (py >= 2877) arcPaths.push(p);
    else textPaths.push(p);
  }
}

const arcPathsJsx = arcPaths.map((p, i) => `        <path d="${p}" pathLength="100" className="logo-arc" />`).join('\n');
const textPathsJsx = textPaths.map((p, i) => `        <path d="${p}" pathLength="100" className="logo-text" />`).join('\n');

const component = `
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
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setMounted(false);
      onComplete?.();
      onClose?.();
    }, 3800); 
    return () => clearTimeout(t);
  }, []);

  if (!mounted && !forceShow) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] bg-white flex items-center justify-center intro-container"
      style={{ animation: 'fadeOut 0.6s ease 3.2s forwards' }}
    >
      <style>{\`
        @keyframes drawStroke {
          0% { stroke-dashoffset: 100; fill: transparent; }
          100% { stroke-dashoffset: 0; fill: transparent; }
        }
        @keyframes fadeInSolid {
          0% { opacity: 0; }
          60% { opacity: 0; }
          100% { opacity: 1; }
        }
        @keyframes fadeOutStroke {
          0% { opacity: 1; }
          70% { opacity: 1; }
          100% { opacity: 0; }
        }
        @keyframes fadeOut {
          to { opacity: 0; pointer-events: none; }
        }

        .logo-container {
          position: relative;
          width: min(480px, 88vw);
          height: auto;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .logo-svg {
          width: 100%;
          height: auto;
          overflow: visible;
          position: relative;
          z-index: 2;
          animation: fadeOutStroke 2.5s ease forwards;
        }

        .logo-solid-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: contain;
          z-index: 1;
          mix-blend-mode: multiply; /* Crucial: makes the white bg of the image completely invisible */
          animation: fadeInSolid 2.5s ease forwards;
        }

        .logo-arc {
          stroke: #FF6A1A;
          stroke-width: 8;
          stroke-dasharray: 100;
          stroke-dashoffset: 100;
          fill: transparent;
          animation: drawStroke 1.5s cubic-bezier(0.25, 1, 0.5, 1) forwards;
        }

        .logo-text {
          stroke: #5A5A5A;
          stroke-width: 8;
          stroke-dasharray: 100;
          stroke-dashoffset: 100;
          fill: transparent;
          animation: drawStroke 1.5s cubic-bezier(0.25, 1, 0.5, 1) 0.3s forwards;
        }
      \`}</style>

      <div className="logo-container">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="125 180 360 105"
          preserveAspectRatio="xMidYMid meet"
          className="logo-svg"
        >
          <g transform="translate(0,517) scale(0.1,-0.1)">
            {/* Orange Arcs */}
${arcPathsJsx}
            {/* Gray Text */}
${textPathsJsx}
          </g>
        </svg>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo-final.png"
          alt="Softvyank Solid Logo"
          className="logo-solid-img"
          draggable={false}
        />
      </div>
    </div>
  );
}
`;

fs.writeFileSync('/Users/swetapopatkadam/Downloads/Softvyank-main/src/components/SoftvyankIntro.tsx', component.trim());
console.log('Intro reverted to the stroke-draw animation that fades into the solid image.');
