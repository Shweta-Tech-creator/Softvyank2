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

  // Transparent mode only applies on the homepage top hero before scrolling
  const isHomePage = pathname === "/";
  const isTransparent = isHomePage && !isScrolled;

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isTransparent
          ? "bg-transparent py-5"
          : "bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-md py-3.5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">

        {/* ── Logo ─────────────────────────────── */}
        <Link href="/" className="flex items-center" aria-label="Softvyank Home">
          <SoftvyankLogo
            variant={isTransparent ? "mono" : "color"}
            className="h-10 md:h-11 w-auto"
          />
        </Link>

        {/* ── Desktop Links ─────────────────────── */}
        <div className="hidden md:flex items-center space-x-7">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative text-sm font-semibold font-inter transition-all duration-200 ${
                  isTransparent
                    ? isActive
                      ? "text-[#09DFF3]"
                      : "text-white/90 hover:text-[#09DFF3]"
                    : isActive
                    ? "text-[#09DFF3]"
                    : "text-[#00263A] hover:text-[#09DFF3]"
                }`}
              >
                {link.name}
                {isActive && (
                  <span
                    className="absolute bottom-[-6px] left-0 w-full h-[2.5px] rounded-full"
                    style={{ background: "#09DFF3" }}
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
            className={`inline-flex items-center justify-center text-sm font-bold px-6 py-2.5 rounded-full shadow-md transition-all duration-300 group ${
              isTransparent
                ? "bg-[#09DFF3] text-[#00263A] hover:bg-white hover:shadow-lg"
                : "bg-[#00263A] text-white hover:bg-[#09DFF3] hover:text-[#00263A] hover:shadow-lg"
            }`}
          >
            Get Started
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* ── Mobile Hamburger ──────────────────── */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`focus:outline-none transition-colors ${
              isTransparent ? "text-white hover:text-[#09DFF3]" : "text-[#00263A] hover:text-[#09DFF3]"
            }`}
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
        className={`md:hidden fixed inset-x-0 top-[64px] bg-white border-b shadow-2xl transition-all duration-300 ease-in-out ${
          isMobileMenuOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
        style={{ borderColor: "rgba(9,223,243,0.2)" }}
      >
        <div className="px-6 py-6 space-y-4 flex flex-col">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-base font-semibold py-2 transition-colors hover:text-[#09DFF3] font-inter ${
                  isActive
                    ? "text-[#09DFF3] border-l-3 pl-3 font-bold"
                    : "text-[#00263A]"
                }`}
                style={isActive ? { borderColor: "#09DFF3" } : {}}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="pt-4 border-t" style={{ borderColor: "rgba(9,223,243,0.2)" }}>
            <Link
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center bg-[#00263A] text-white font-bold py-3 px-6 rounded-full text-center shadow-md hover:bg-[#09DFF3] hover:text-[#00263A] transition-all"
            >
              Get Started
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
