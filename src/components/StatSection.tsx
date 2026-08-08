"use client";

import React, { useEffect, useState } from "react";

interface StatItemProps {
  value: number;
  suffix: string;
  label: string;
  duration?: number;
}

function StatItem({ value, suffix, label, duration = 1500 }: StatItemProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;

    const totalMiliseconds = duration;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 15);
    
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) {
        clearInterval(timer);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value, duration]);

  return (
    <div className="text-center p-6 md:p-8 rounded-3xl bg-gray-50/50 border border-gray-100/50 shadow-soft">
      <span className="block text-4xl md:text-5xl lg:text-6xl font-extrabold text-charcoal font-poppins mb-2">
        {count}
        <span className="text-primary">{suffix}</span>
      </span>
      <span className="text-sm font-semibold text-muted-text font-inter tracking-wide uppercase">
        {label}
      </span>
    </div>
  );
}

export default function StatSection() {
  const stats = [
    { value: 150, suffix: "+", label: "Projects Completed" },
    { value: 99, suffix: "%", label: "Client Satisfaction" },
    { value: 50, suffix: "+", label: "Engineers & Designers" },
    { value: 10, suffix: "+", label: "Years Experience" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <StatItem
          key={stat.label}
          value={stat.value}
          suffix={stat.suffix}
          label={stat.label}
        />
      ))}
    </div>
  );
}
