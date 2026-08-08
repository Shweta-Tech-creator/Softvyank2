"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary" | "cyan";
  showArrow?: boolean;
  className?: string;
}

export default function Button({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  showArrow = false,
  className = "",
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-bold text-sm rounded-full transition-all duration-300 transform outline-none focus:outline-none group";

  const variants = {
    // Deep navy background + white text — primary brand action
    primary:
      "bg-[#00263A] hover:bg-[#09DFF3] text-white hover:text-[#00263A] shadow-md hover:shadow-lg hover:shadow-[#09DFF3]/20 hover:-translate-y-0.5 active:translate-y-0 py-3.5 px-8 border-2 border-[#00263A] hover:border-[#09DFF3]",
    // Outlined / ghost — secondary action
    secondary:
      "bg-transparent border-2 border-[#5889A2] hover:border-[#09DFF3] text-[#00263A] hover:text-[#09DFF3] py-3 px-8 hover:-translate-y-0.5",
    // Solid cyan — highlighted accent action
    cyan:
      "bg-[#09DFF3] hover:bg-[#00B8CF] text-[#00263A] shadow-md hover:shadow-lg hover:shadow-[#09DFF3]/30 hover:-translate-y-0.5 active:translate-y-0 py-3.5 px-8",
  };

  const content = (
    <>
      {children}
      {showArrow && (
        <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
      )}
    </>
  );

  const mergedClassName = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={mergedClassName}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={mergedClassName}>
      {content}
    </button>
  );
}
