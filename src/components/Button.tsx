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
      "bg-[#3A3A3A] hover:bg-[#FF7625] text-white hover:text-[#3A3A3A] shadow-md hover:shadow-lg hover:shadow-[#FF7625]/20 hover:-translate-y-0.5 active:translate-y-0 py-3.5 px-8 border-2 border-[#3A3A3A] hover:border-[#FF7625]",
    // Outlined / ghost — secondary action
    secondary:
      "bg-transparent border-2 border-[#8B8B8B] hover:border-[#FF7625] text-[#3A3A3A] hover:text-[#FF7625] py-3 px-8 hover:-translate-y-0.5",
    // Solid cyan — highlighted accent action
    cyan:
      "bg-[#FF7625] hover:bg-[#E56A10] text-[#3A3A3A] shadow-md hover:shadow-lg hover:shadow-[#FF7625]/30 hover:-translate-y-0.5 active:translate-y-0 py-3.5 px-8",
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
