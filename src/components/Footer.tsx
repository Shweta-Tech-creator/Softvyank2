"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SoftvyankLogo from "./SoftvyankLogo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const serviceLinks = [
    { name: "Web Development", href: "/services#web-development" },
    { name: "Mobile App Development", href: "/services#mobile-development" },
    { name: "UI/UX Design", href: "/services#ui-ux-design" },
    { name: "Cloud Solutions", href: "/services#cloud-solutions" },
    { name: "AI Solutions", href: "/services#ai-solutions" },
  ];

  const companyLinks = [
    { name: "About Us", href: "/about" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Services", href: "/services" },
    { name: "FAQs", href: "/faq" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <footer style={{ background: "#FFFFFF", color: "#1e293b" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

          {/* Brand Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center">
              {/* Using standard color variant since background is now white */}
              <SoftvyankLogo variant="color" className="h-14 w-auto" />
            </Link>
            <p className="text-sm leading-relaxed font-inter text-slate-600">
              Softvyank is a premium digital agency delivering enterprise-level technology solutions.
              We design and build software that scales businesses and empowers teams.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-3">
              <a
                href="#"
                className="w-9 h-9 flex items-center justify-center rounded-full transition-all duration-300"
                style={{
                  background: "rgba(255,118,37,0.1)",
                  border: "1px solid rgba(255,118,37,0.2)",
                  color: "#FF7625",
                }}
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect x="2" y="9" width="4" height="12"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
              <a
                href="#"
                className="w-9 h-9 flex items-center justify-center rounded-full transition-all duration-300"
                style={{
                  background: "rgba(255,118,37,0.1)",
                  border: "1px solid rgba(255,118,37,0.2)",
                  color: "#FF7625",
                }}
                aria-label="Twitter"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3
              className="text-xs font-bold uppercase tracking-wider font-poppins mb-6"
              style={{ color: "#FF7625" }}
            >
              Services
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm font-inter transition-colors text-slate-600"
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#FF7625")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#475569")}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3
              className="text-xs font-bold uppercase tracking-wider font-poppins mb-6"
              style={{ color: "#FF7625" }}
            >
              Company
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm font-inter transition-colors text-slate-600"
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#FF7625")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#475569")}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3
              className="text-xs font-bold uppercase tracking-wider font-poppins"
              style={{ color: "#FF7625" }}
            >
              Stay Updated
            </h3>
            <p className="text-sm font-inter leading-relaxed text-slate-600">
              Subscribe to our monthly newsletter for engineering insights and industry trends.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col space-y-3">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Your business email"
                  required
                  className="w-full rounded-full px-5 py-3 text-sm font-inter transition-all focus:outline-none placeholder:text-slate-400"
                  style={{
                    background: "#f8fafc",
                    border: "1px solid rgba(255,118,37,0.3)",
                    color: "#0f172a",
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "#FF7625")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,118,37,0.3)")}
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1.5 w-9 h-9 flex items-center justify-center rounded-full transition-colors hover:opacity-90"
                  style={{ background: "#FF7625", color: "#FFFFFF" }}
                  aria-label="Subscribe"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div
          className="mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(0,0,0,0.1)" }}
        >
          <p className="text-xs font-inter text-slate-500">
            &copy; {currentYear} Softvyank. All rights reserved.
          </p>
          <div className="flex space-x-6 text-xs font-inter text-slate-500">
            <a
              href="#"
              className="transition-colors hover:text-[#FF7625]"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="transition-colors hover:text-[#FF7625]"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
