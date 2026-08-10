"use client";

import React, { useState } from "react";
import {
  Mail, Phone, MapPin, Clock, Globe2, ArrowRight, Sparkles,
  ShieldCheck, Calendar, UserCheck, CheckSquare, Send, CheckCircle2,
  Zap, Bot, Layers, Smartphone
} from "lucide-react";

// ── Project types & budgets ───────────────────────────────────────────────
const projectTypes = [
  { name: "Web Development", icon: <Globe2 className="w-4 h-4" />, multiplier: 1.0, team: "1 Architect + 2 Fullstack Devs" },
  { name: "Mobile Apps", icon: <Smartphone className="w-4 h-4" />, multiplier: 1.3, team: "1 Architect + 1 iOS + 1 Android Dev" },
  { name: "UI/UX Design", icon: <Layers className="w-4 h-4" />, multiplier: 0.7, team: "1 UX Researcher + 1 Senior UI Designer" },
  { name: "Cloud & DevOps", icon: <Zap className="w-4 h-4" />, multiplier: 0.9, team: "1 Solutions Architect + 1 DevOps Eng" },
  { name: "AI & Analytics", icon: <Bot className="w-4 h-4" />, multiplier: 1.4, team: "1 Lead Data Scientist + 2 ML Engineers" },
];
const budgets = [
  { range: "Under $10,000", baseWeeks: 6 },
  { range: "$10,000 – $30,000", baseWeeks: 10 },
  { range: "$30,000 – $70,000", baseWeeks: 14 },
  { range: "$70,000 – $100,000", baseWeeks: 18 },
  { range: "$100,000+", baseWeeks: 24 },
];
const offices = [
  { city: "New York", flag: "🇺🇸", address: "100 Grand St, Manhattan, NY 10013", phone: "+1 (212) 555-0190", hours: "9 AM – 6 PM EST", coords: "40.7°N / 74.0°W", left: "20%", top: "42%" },
  { city: "London", flag: "🇬🇧", address: "24 Old Queen St, Westminster, SW1H 9HP", phone: "+44 (20) 7946 0958", hours: "9 AM – 6 PM GMT", coords: "51.5°N / 0.1°W", left: "54%", top: "30%" },
  { city: "Munich", flag: "🇩🇪", address: "Theresienhöhe 28, 80339 München", phone: "+49 (89) 2444 0800", hours: "9 AM – 6 PM CET", coords: "48.1°N / 11.5°E", left: "57%", top: "32%" },
];

const accent = "#FF7625";

// ── Contact Form ───────────────────────────────────────────────────────────
function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", projectType: "", budget: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const inputClass = (field: string) =>
    `w-full px-4 py-3.5 rounded-xl text-sm font-inter text-slate-700 placeholder-slate-400 focus:outline-none transition-all duration-300 bg-slate-50 border ${
      focused === field ? "border-[#FF7625] shadow-[0_0_0_3px_rgba(255,118,37,0.12)]" : "border-slate-200 hover:border-slate-300"
    }`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", company: "", projectType: "", budget: "", message: "" }); }, 4000);
  };

  if (submitted) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center space-y-5 py-16">
        <div className="relative">
          <div className="absolute inset-0 rounded-full animate-ping" style={{ background: "rgba(16,185,129,0.3)" }} />
          <div className="relative w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
            <CheckCircle2 className="w-10 h-10 text-emerald-400" />
          </div>
        </div>
        <h3 className="text-2xl font-extrabold font-poppins text-white">Message Received!</h3>
        <p className="text-sm text-slate-400 font-inter max-w-xs leading-relaxed">
          A senior Softvyank architect will reach out within 24 hours via your work email.
        </p>
        <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Ticket queued · Priority: HIGH
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold font-mono uppercase tracking-widest text-slate-500">Full Name</label>
          <input type="text" required placeholder="Jane Doe" value={form.name}
            className={inputClass("name")}
            onFocus={() => setFocused("name")} onBlur={() => setFocused(null)}
            onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold font-mono uppercase tracking-widest text-slate-500">Work Email</label>
          <input type="email" required placeholder="jane@company.com" value={form.email}
            className={inputClass("email")}
            onFocus={() => setFocused("email")} onBlur={() => setFocused(null)}
            onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold font-mono uppercase tracking-widest text-slate-500">Phone (optional)</label>
          <input type="tel" placeholder="+1 (555) 000-0000" value={form.phone}
            className={inputClass("phone")}
            onFocus={() => setFocused("phone")} onBlur={() => setFocused(null)}
            onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </div>
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold font-mono uppercase tracking-widest text-slate-500">Company</label>
          <input type="text" placeholder="Acme Corp" value={form.company}
            className={inputClass("company")}
            onFocus={() => setFocused("company")} onBlur={() => setFocused(null)}
            onChange={(e) => setForm({ ...form, company: e.target.value })} />
        </div>
      </div>

      {/* Project Type */}
      <div className="space-y-2">
        <label className="text-[10px] font-bold font-mono uppercase tracking-widest text-slate-500">What are you building?</label>
        <div className="flex flex-wrap gap-2">
          {projectTypes.map((t) => (
            <button key={t.name} type="button"
              onClick={() => setForm({ ...form, projectType: t.name })}
              className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-full border transition-all duration-300"
              style={{
                background: form.projectType === t.name ? accent : "#f1f5f9",
                color: form.projectType === t.name ? "#1A1A1A" : "#64748b",
                borderColor: form.projectType === t.name ? accent : "#e2e8f0",
                boxShadow: form.projectType === t.name ? `0 0 16px ${accent}40` : "none",
              }}
            >
              {t.icon}{t.name}
            </button>
          ))}
        </div>
      </div>

      {/* Budget */}
      <div className="space-y-1.5">
        <label className="text-[10px] font-bold font-mono uppercase tracking-widest text-slate-500">Project Budget</label>
        <select value={form.budget}
          onChange={(e) => setForm({ ...form, budget: e.target.value })}
          className="w-full px-4 py-3.5 rounded-xl text-sm font-inter text-slate-700 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-[#FF7625] focus:outline-none transition-all duration-300 cursor-pointer"
          style={{ colorScheme: "light" }}
        >
          <option value="" disabled style={{ background: "#1A1A1A" }}>Select a budget range</option>
          {budgets.map((b) => <option key={b.range} value={b.range} style={{ background: "#fff", color: "#334155" }}>{b.range}</option>)}
        </select>
      </div>

      {/* Message */}
      <div className="space-y-1.5">
        <label className="text-[10px] font-bold font-mono uppercase tracking-widest text-slate-500">Project Brief</label>
        <textarea required rows={4} placeholder="Tell us about your product goals, current stack, timeline, and any technical constraints..."
          value={form.message}
          onFocus={() => setFocused("message")} onBlur={() => setFocused(null)}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className={`${inputClass("message")} resize-none`}
        />
      </div>

      {/* Submit */}
      <button type="submit"
        className="w-full inline-flex items-center justify-center gap-3 text-sm font-bold font-poppins py-4 rounded-xl transition-all duration-300 group relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, #FF7625, #FF9A5C)`, color: "#1A1A1A", boxShadow: "0 0 32px rgba(255, 118, 37,0.35)" }}
      >
        <Send className="w-4 h-4" />
        Send to Engineering Team
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      </button>
    </form>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────
export default function Contact() {
  const [selectedOffice, setSelectedOffice] = useState("New York");
  const [calcType, setCalcType] = useState("Web Development");
  const [calcBudget, setCalcBudget] = useState("$30,000 – $70,000");

  const estimates = () => {
    const type = projectTypes.find((t) => t.name === calcType) || projectTypes[0];
    const bud = budgets.find((b) => b.range === calcBudget) || budgets[2];
    const w = Math.round(bud.baseWeeks * type.multiplier);
    return { timeline: `${Math.round(w * 0.85)}–${Math.round(w * 1.15)} Weeks`, team: type.team, sprints: Math.ceil(w / 2) };
  };
  const est = estimates();
  const office = offices.find((o) => o.city === selectedOffice)!;

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-24 md:pt-36 space-y-20">

        {/* ── Hero ──────────────────────────────────────────────── */}
        <section className="text-center max-w-4xl mx-auto space-y-7 px-4 sm:px-6">
          <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.25em] px-4 py-1.5 rounded-full animate-hero-badge"
            style={{ color: "#3A3A3A", background: "rgba(255,118,37,0.1)", border: "1px solid rgba(255,118,37,0.25)" }}>
            <Sparkles className="w-3.5 h-3.5 animate-pulse text-[#FF7625]" />
            Start a Conversation
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black font-poppins text-[#3A3A3A] leading-[1.08] tracking-tight animate-hero-title">
            Let&apos;s Build Something<br />
            <span style={{ color: "#FF7625" }}>Extraordinary.</span>
          </h1>
          <p className="text-sm sm:text-base md:text-xl text-slate-500 font-inter leading-relaxed max-w-2xl mx-auto animate-hero-sub">
            Whether you have a full brief or just an idea — our senior architects are ready to scope, plan, and build with you.
          </p>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 pt-2 animate-hero-sub">
            {[
              { icon: <ShieldCheck className="w-3.5 h-3.5" />, label: "NDA signed before scoping" },
              { icon: <Clock className="w-3.5 h-3.5" />, label: "24h response guarantee" },
              { icon: <CheckSquare className="w-3.5 h-3.5" />, label: "Free 60-min consultation" },
            ].map((b) => (
              <span key={b.label} className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 px-3 py-1.5 rounded-full"
                style={{ background: "#f1f5f9", border: "1px solid #e2e8f0" }}>
                <span style={{ color: accent }}>{b.icon}</span>{b.label}
              </span>
            ))}
          </div>
        </section>

        {/* ── Form + Sidebar ─────────────────────────────────────── */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Contact Form */}
          <div className="lg:col-span-7 rounded-3xl p-8 md:p-10 bg-white shadow-xl border border-slate-100">
            <div className="mb-8 space-y-2">
              <h2 className="text-2xl font-extrabold font-poppins text-[#3A3A3A]">Send Us a Brief</h2>
              <p className="text-sm text-slate-400 font-inter">We read every submission personally. No auto-replies.</p>
            </div>
            <ContactForm />
          </div>

          {/* Sidebar Info */}
          <div className="lg:col-span-5 space-y-6">

            {/* Direct channels */}
            <div className="rounded-3xl p-7 space-y-5 bg-slate-50 border border-slate-100">
              <h3 className="text-sm font-bold font-mono uppercase tracking-widest text-slate-400">Direct Channels</h3>

              <a href="mailto:build@softvyank.com" className="flex items-center gap-4 p-4 rounded-2xl group transition-all duration-300 hover:bg-slate-100">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(255,118,37,0.1)", border: "1px solid rgba(255,118,37,0.2)" }}>
                  <Mail className="w-4.5 h-4.5" style={{ color: accent }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400">Business & Scoping</p>
                  <p className="text-sm font-bold text-[#3A3A3A] truncate group-hover:text-[#FF7625] transition-colors">build@softvyank.com</p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-[#FF7625] transition-all group-hover:translate-x-1" />
              </a>

              <a href="tel:+12125550190" className="flex items-center gap-4 p-4 rounded-2xl group transition-all duration-300 hover:bg-slate-100">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(255,154,92,0.1)", border: "1px solid rgba(255,154,92,0.2)" }}>
                  <Phone className="w-4.5 h-4.5 text-[#FF7625]" />
                </div>
                <div className="flex-1">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400">Coordinator Hotline</p>
                  <p className="text-sm font-bold text-[#3A3A3A] group-hover:text-[#FF7625] transition-colors">+1 (212) 555-0190</p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-[#FF7625] transition-all group-hover:translate-x-1" />
              </a>
            </div>

            {/* NDA note */}
            <div className="rounded-2xl p-5 flex gap-3 bg-slate-50 border border-slate-200">
              <ShieldCheck className="w-5 h-5 flex-shrink-0 mt-0.5 text-[#FF7625]" />
              <p className="text-xs text-slate-500 font-inter leading-relaxed">
                <span className="text-[#3A3A3A] font-bold">NDAs & Secure Scoping:</span> We sign standard NDAs before receiving any proprietary specs, wireframes, or database assets. Request our template via email.
              </p>
            </div>

            {/* Response promise */}
            <div className="rounded-2xl p-5 flex gap-3 bg-emerald-50 border border-emerald-100">
              <Clock className="w-5 h-5 flex-shrink-0 mt-0.5 text-emerald-500" />
              <p className="text-xs text-slate-500 font-inter leading-relaxed">
                <span className="text-[#3A3A3A] font-bold">24-Hour Response Guarantee:</span> All inquiries receive a personal reply from a senior engineer or solutions architect within one business day.
              </p>
            </div>
          </div>
        </section>

        {/* ── Scoping Estimator ──────────────────────────────────── */}
        <section className="rounded-3xl p-8 md:p-12 space-y-10 bg-white shadow-xl border border-slate-100">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                style={{ color: accent, background: "rgba(255,118,37,0.1)", border: "1px solid rgba(255,118,37,0.2)" }}>
                <Sparkles className="w-3 h-3 text-[#FF7625]" /> Interactive Estimator
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold font-poppins text-[#3A3A3A]">Scoping & Resource Planner</h2>
              <p className="text-sm text-slate-500 font-inter max-w-lg">
                Select your requirements below to instantly estimate typical development timelines and team allocations.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {/* Controls */}
            <div className="space-y-7">
              <div className="space-y-3">
                <p className="text-[10px] font-bold font-mono uppercase tracking-widest text-slate-500">Solution Type</p>
                <div className="flex flex-wrap gap-2">
                  {projectTypes.map((t) => (
                    <button key={t.name} onClick={() => setCalcType(t.name)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-full border transition-all duration-300"
                      style={{
                        background: calcType === t.name ? accent : "#f1f5f9",
                        color: calcType === t.name ? "#FFFFFF" : "#64748b",
                        borderColor: calcType === t.name ? accent : "#e2e8f0",
                        boxShadow: calcType === t.name ? `0 0 16px ${accent}40` : "none",
                      }}
                    >
                      {t.icon}{t.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-[10px] font-bold font-mono uppercase tracking-widest text-slate-500">Budget Range</p>
                <div className="flex flex-wrap gap-2">
                  {budgets.map((b) => (
                    <button key={b.range} onClick={() => setCalcBudget(b.range)}
                      className="text-xs font-bold px-4 py-2 rounded-full border transition-all duration-300"
                      style={{
                        background: calcBudget === b.range ? "rgba(255,118,37,0.15)" : "#f1f5f9",
                        color: calcBudget === b.range ? "#FF7625" : "#64748b",
                        borderColor: calcBudget === b.range ? "rgba(255,118,37,0.4)" : "#e2e8f0",
                      }}
                    >
                      {b.range}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {[
                { icon: <Calendar className="w-5 h-5" />, label: "Timeline", value: est.timeline, color: accent },
                { icon: <UserCheck className="w-5 h-5" />, label: "Team Allocation", value: est.team, color: "#FF9A5C", small: true },
                { icon: <CheckSquare className="w-5 h-5" />, label: "Dev Sprints", value: `${est.sprints} sprints`, color: "#FF7625" },
              ].map((stat) => (
                <div key={stat.label} className="p-5 rounded-2xl space-y-3 transition-all duration-300"
                  style={{ background: "#f8fafc", border: `1px solid ${stat.color}20` }}>
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: `${stat.color}15`, color: stat.color }}>
                    {stat.icon}
                  </div>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500">{stat.label}</p>
                  <p className={`font-bold font-poppins text-slate-800 leading-snug ${stat.small ? "text-sm" : "text-lg"}`}>{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Office Selector + Map ──────────────────────────────── */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Office List */}
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2">
              <h2 className="text-2xl md:text-3xl font-extrabold font-poppins text-[#3A3A3A]">Regional Headquarters</h2>
              <p className="text-sm text-slate-500 font-inter">Click a hub to highlight it on the map.</p>
            </div>
            {offices.map((o) => {
              const isActive = selectedOffice === o.city;
              return (
                <button key={o.city} onClick={() => setSelectedOffice(o.city)}
                  className="w-full text-left p-6 rounded-2xl border transition-all duration-300 group"
                  style={{
                    background: isActive ? "rgba(255,118,37,0.08)" : "#f8fafc",
                    borderColor: isActive ? "#FF7625" : "#e2e8f0",
                    boxShadow: isActive ? "0 4px 20px rgba(255,118,37,0.18)" : "none",
                  }}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{o.flag}</span>
                      <span className="text-base font-extrabold font-poppins" style={{ color: isActive ? "#3A3A3A" : "#334155" }}>
                        {o.city}
                      </span>
                    </div>
                    <div className={`w-3 h-3 rounded-full transition-all ${isActive ? "animate-pulse" : ""}`}
                      style={{ background: isActive ? "#FF7625" : "#cbd5e1" }} />
                  </div>
                  <div className="space-y-2 text-sm font-inter text-slate-500">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5 text-slate-400" /><span>{o.address}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Clock className="w-4 h-4 flex-shrink-0 text-slate-400" /><span>{o.hours}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Constellation Map */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden relative shadow-2xl"
            style={{ height: "460px", background: "#3A3A3A", border: "1px solid rgba(255,118,37,0.3)" }}>

            {/* Grid overlay */}
            <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 100 100" preserveAspectRatio="none">
              {[20, 40, 60, 80].map((v) => (
                <React.Fragment key={v}>
                  <line x1="0" y1={v} x2="100" y2={v} stroke="rgba(255,118,37,0.25)" strokeWidth="0.3" />
                  <line x1={v} y1="0" x2={v} y2="100" stroke="rgba(255,118,37,0.25)" strokeWidth="0.3" />
                </React.Fragment>
              ))}
            </svg>

            {/* Constellation network */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="arc-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(255,118,37,0.1)" />
                  <stop offset="50%" stopColor="rgba(255,118,37,0.9)" />
                  <stop offset="100%" stopColor="rgba(255,118,37,0.1)" />
                </linearGradient>
              </defs>
              {/* Background nodes */}
              {[[8,30],[10,42],[32,72],[58,75],[72,50],[80,58],[88,32],[92,78]].map(([cx,cy],i) => (
                <circle key={i} cx={cx} cy={cy} r="0.8" fill="rgba(255,118,37,0.4)" />
              ))}
              {/* Static arcs NY→London→Munich */}
              <path d="M 20,42 Q 37,26 54,30" stroke="rgba(255,118,37,0.3)" strokeWidth="1.5" fill="none" />
              <path d="M 54,30 Q 55.5,31 57,32" stroke="rgba(255,118,37,0.3)" strokeWidth="1.5" fill="none" />
              {/* Animated flow arcs */}
              <path d="M 20,42 Q 37,26 54,30" stroke="url(#arc-grad)" strokeWidth="2" fill="none"
                strokeDasharray="10 30" style={{ animation: "dash-move 3s linear infinite" }} />
              <path d="M 54,30 Q 55.5,31 57,32" stroke="url(#arc-grad)" strokeWidth="2" fill="none"
                strokeDasharray="4 10" style={{ animation: "dash-move 2s linear infinite" }} />
            </svg>

            {/* Office pins */}
            <div className="absolute inset-0">
              {offices.map((o) => {
                const isActive = selectedOffice === o.city;
                return (
                  <button key={o.city} onClick={() => setSelectedOffice(o.city)}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 group"
                    style={{ left: o.left, top: o.top }}>
                    {/* Ping ring */}
                    {isActive && (
                      <span className="absolute w-6 h-6 rounded-full animate-ping" style={{ background: "rgba(255,118,37,0.5)" }} />
                    )}
                    <span className="relative w-4 h-4 rounded-full border-2 border-white transition-all duration-300 shadow-md"
                      style={{ background: isActive ? "#FF7625" : "rgba(255,255,255,0.4)", transform: isActive ? "scale(1.3)" : "scale(1)" }} />
                    <span className="text-[10px] font-bold font-poppins px-2.5 py-1 rounded-md shadow-lg whitespace-nowrap transition-all"
                      style={{
                        background: isActive ? "#FF7625" : "#1A1A1A",
                        color: isActive ? "#FFFFFF" : "#ffffff",
                        border: `1px solid ${isActive ? "#FF7625" : "rgba(255,118,37,0.3)"}`,
                      }}>
                      {o.city}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active office info overlay */}
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl p-4 flex items-center justify-between transition-all duration-500 shadow-xl"
              style={{ background: "rgba(26,26,26,0.95)", border: "1px solid rgba(255,118,37,0.3)", backdropFilter: "blur(12px)" }}>
              <div className="space-y-0.5">
                <p className="text-[10px] font-mono uppercase tracking-widest text-[#FF7625]">ACTIVE HUB</p>
                <p className="text-sm font-bold text-white font-poppins">{office.city} · {office.coords}</p>
                <p className="text-xs text-slate-300 font-inter">{office.phone}</p>
              </div>
              <div className="text-right space-y-0.5">
                <div className="flex items-center gap-1.5 justify-end">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px] font-mono font-bold text-emerald-400">ONLINE</span>
                </div>
                <p className="text-xs text-slate-400">{office.hours}</p>
              </div>
            </div>

            {/* Corner labels */}
            <div className="absolute top-4 left-4 text-[10px] font-mono font-bold text-[#FF7625]/80">GRID: SOFTVYANK GLOBAL ROUTING</div>
            <div className="absolute top-4 right-4 text-[10px] font-mono font-bold text-[#FF7625]/80">STATUS: ACTIVE</div>
          </div>
        </section>
      </div>

      <style>{`
        @keyframes dash-move {
          from { stroke-dashoffset: 40; }
          to { stroke-dashoffset: 0; }
        }
      `}</style>
    </div>
  );
}
