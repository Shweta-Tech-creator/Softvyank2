"use client";

import React from "react";

interface TeamCardProps {
  name: string;
  role: string;
  gradientFrom: string;
  gradientTo: string;
}

export default function TeamCard({
  name,
  role,
  gradientFrom,
  gradientTo,
}: TeamCardProps) {
  return (
    <div className="group rounded-3xl bg-white border border-gray-100 p-4 shadow-soft hover:shadow-lg transition-all duration-300">
      {/* Dynamic Avatar Container */}
      <div
        className={`w-full aspect-square rounded-2xl bg-gradient-to-br ${gradientFrom} ${gradientTo} mb-6 relative overflow-hidden flex items-center justify-center`}
      >
        <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]" />
        
        {/* Modern Vector Style Portrait Overlay */}
        <div className="relative w-24 h-24 rounded-full bg-white/90 shadow-lg border border-white/40 flex items-center justify-center transform group-hover:scale-105 transition-transform duration-300">
          <span className="text-3xl font-extrabold text-charcoal font-poppins">
            {name.split(" ").map((n) => n[0]).join("")}
          </span>
        </div>

        {/* Social Overlay */}
        <div className="absolute bottom-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          <a
            href="#"
            className="w-8 h-8 flex items-center justify-center rounded-full bg-white text-charcoal hover:text-primary shadow-md hover:scale-110 transition-all"
            aria-label="LinkedIn"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
              <rect x="2" y="9" width="4" height="12"/>
              <circle cx="4" cy="4" r="2"/>
            </svg>
          </a>
          <a
            href="#"
            className="w-8 h-8 flex items-center justify-center rounded-full bg-white text-charcoal hover:text-primary shadow-md hover:scale-110 transition-all"
            aria-label="Twitter"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Profile Details */}
      <div className="px-2 pb-2">
        <h4 className="text-lg font-bold font-poppins text-charcoal group-hover:text-primary transition-colors duration-300">
          {name}
        </h4>
        <p className="text-sm font-semibold text-primary mt-1 font-inter">
          {role}
        </p>
      </div>
    </div>
  );
}
