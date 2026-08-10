"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import SoftvyankLogo from "./SoftvyankLogo";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "FAQ", href: "/faq" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    /* Outer wrapper: fixed, full width, just adds padding + pointer-events trick */
    <div className="fixed top-0 left-0 w-full z-50 flex justify-center px-5 md:px-10 pt-4 pointer-events-none">
      {/* The pill/tube navbar itself */}
      <nav
        className={`pointer-events-auto w-full max-w-6xl transition-all duration-300
          rounded-full border border-white/60
          bg-white/90 backdrop-blur-md
          ${isScrolled ? "py-2 shadow-2xl" : "py-3 shadow-lg"}
        `}
        style={{
          // Extra subtle ring for the "tube" depth effect
          boxShadow: isScrolled
            ? "0 8px 40px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.9)"
            : "0 4px 24px rgba(0,0,0,0.10), inset 0 1px 0 rgba(255,255,255,0.9)",
        }}
      >
        <div className="px-5 lg:px-8 flex items-center justify-between">

          {/* ── Logo ─────────────────────────────── */}
          <Link href="/" className="flex items-center shrink-0" aria-label="Softvyank Home">
            <SoftvyankLogo
              variant="color"
              className="h-11 md:h-13 w-auto"
            />
          </Link>

          {/* ── Desktop Links ─────────────────────── */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative text-sm font-semibold font-inter transition-all duration-200 ${
                    isActive
                      ? "text-[#FF7625]"
                      : "text-[#3A3A3A] hover:text-[#FF7625]"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span
                      className="absolute bottom-[-6px] left-0 w-full h-[2.5px] rounded-full"
                      style={{ background: "#FF7625" }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* ── Desktop CTA ───────────────────────── */}
          <div className="hidden md:flex items-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center text-sm font-bold px-5 py-2 rounded-full shadow-md transition-all duration-300 group bg-[#FF7625] text-white hover:bg-[#E05F12] hover:shadow-lg"
            >
              Get Started
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* ── Mobile Hamburger ──────────────────── */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="focus:outline-none transition-colors text-[#3A3A3A] hover:text-[#FF7625]"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* ── Mobile Drawer ─────────────────────────── */}
        <div
          className={`md:hidden absolute left-0 right-0 top-full mt-3 mx-2 bg-white rounded-3xl border shadow-2xl transition-all duration-300 ease-in-out ${
            isMobileMenuOpen
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 -translate-y-4 pointer-events-none"
          }`}
          style={{ borderColor: "rgba(255,118,37,0.2)" }}
        >
          <div className="px-6 py-6 space-y-4 flex flex-col">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-base font-semibold py-2 transition-colors hover:text-[#FF7625] font-inter ${
                    isActive
                      ? "text-[#FF7625] border-l-2 pl-3"
                      : "text-[#3A3A3A]"
                  }`}
                  style={isActive ? { borderColor: "#FF7625" } : {}}
                >
                  {link.name}
                </Link>
              );
            })}
            <div className="pt-4 border-t" style={{ borderColor: "rgba(255,118,37,0.2)" }}>
              <Link
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center bg-[#FF7625] text-white font-bold py-3 px-6 rounded-full text-center shadow-md hover:bg-[#E05F12] transition-all"
              >
                Get Started
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
