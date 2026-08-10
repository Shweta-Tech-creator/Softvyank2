"use client";

import React, { useState, useEffect, useRef } from "react";
import { ChevronDown, Plus, Minus } from "lucide-react";

interface FAQAccordionProps {
  question: string;
  answer: string;
  index: number;
  category: string;
  isOpen: boolean;
  onToggle: () => void;
}

export default function FAQAccordion({ question, answer, index, category, isOpen, onToggle }: FAQAccordionProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setHeight(isOpen ? contentRef.current.scrollHeight : 0);
    }
  }, [isOpen]);

  const categoryColors: Record<string, string> = {
    General: "#FF7625",
    Services: "#FF9A5C",
    Cloud: "#8B5CF6",
    Support: "#10B981",
  };
  const accent = categoryColors[category] ?? "#FF7625";

  return (
    <div
      className="group relative border-b transition-all duration-300"
      style={{ borderColor: isOpen ? `${accent}30` : "rgba(58, 58, 58, 0.07)" }}
    >
      {/* Animated left accent bar */}
      <div
        className="absolute left-0 top-0 w-0.5 rounded-full transition-all duration-500"
        style={{
          height: isOpen ? "100%" : "0%",
          background: `linear-gradient(to bottom, ${accent}, transparent)`,
        }}
      />

      <button
        onClick={onToggle}
        className="w-full flex items-start gap-5 py-6 px-6 text-left focus:outline-none"
      >
        {/* Number Index */}
        <span
          className="flex-shrink-0 w-8 h-8 rounded-full text-xs font-black font-mono flex items-center justify-center transition-all duration-300 mt-0.5"
          style={{
            background: isOpen ? accent : "rgba(58, 58, 58, 0.06)",
            color: isOpen ? "#1A1A1A" : "rgba(58, 58, 58, 0.35)",
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* Question text */}
        <span
          className="flex-1 text-base md:text-lg font-bold font-poppins leading-snug transition-colors duration-300"
          style={{ color: isOpen ? "#3A3A3A" : "#334155" }}
        >
          {question}
        </span>

        {/* Toggle icon */}
        <span
          className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 mt-0.5"
          style={{
            background: isOpen ? `${accent}15` : "rgba(58, 58, 58, 0.04)",
            border: `1px solid ${isOpen ? `${accent}40` : "rgba(58, 58, 58, 0.1)"}`,
          }}
        >
          {isOpen
            ? <Minus className="w-3.5 h-3.5" style={{ color: accent }} />
            : <Plus className="w-3.5 h-3.5 text-slate-400" />
          }
        </span>
      </button>

      {/* Answer panel */}
      <div
        className="overflow-hidden transition-all duration-500 ease-in-out"
        style={{ height }}
      >
        <div ref={contentRef} className="px-6 pb-6 pl-[4.25rem]">
          <p className="text-sm md:text-base font-inter leading-relaxed text-slate-500">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}
