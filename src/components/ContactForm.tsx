"use client";

import React, { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    projectType: "",
    budget: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const projectTypes = [
    "Web Development",
    "Mobile Development",
    "UI/UX Design",
    "Cloud Solutions",
    "AI & Analytics",
  ];

  const budgetRanges = [
    "Under $10,000",
    "$10,000 - $30,000",
    "$30,000 - $70,000",
    "$70,000 - $100,000",
    "$100,000+",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate successful form delivery
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        projectType: "",
        budget: "",
        message: "",
      });
    }, 3000);
  };

  return (
    <div className="bg-white border border-gray-100 shadow-soft p-8 md:p-10 rounded-3xl relative overflow-hidden">
      {isSubmitted ? (
        <div className="py-16 text-center flex flex-col items-center justify-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center text-green-500 mb-4 animate-bounce">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold font-poppins text-charcoal">
            Message Sent!
          </h3>
          <p className="text-sm text-muted-text font-inter max-w-xs">
            Thank you for reaching out. A Softvyank advisor will contact you within 24 hours.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div className="flex flex-col space-y-2">
              <label htmlFor="name" className="text-xs font-bold text-charcoal uppercase tracking-wider font-inter">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="John Doe"
                className="bg-gray-50 border border-gray-100 hover:border-gray-200 focus:border-primary focus:bg-white focus:outline-none rounded-xl px-4 py-3 text-sm font-inter text-charcoal transition-all placeholder-gray-400"
              />
            </div>
            
            {/* Email */}
            <div className="flex flex-col space-y-2">
              <label htmlFor="email" className="text-xs font-bold text-charcoal uppercase tracking-wider font-inter">
                Work Email
              </label>
              <input
                type="email"
                id="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="john@company.com"
                className="bg-gray-50 border border-gray-100 hover:border-gray-200 focus:border-primary focus:bg-white focus:outline-none rounded-xl px-4 py-3 text-sm font-inter text-charcoal transition-all placeholder-gray-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Phone */}
            <div className="flex flex-col space-y-2">
              <label htmlFor="phone" className="text-xs font-bold text-charcoal uppercase tracking-wider font-inter">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+1 (555) 000-0000"
                className="bg-gray-50 border border-gray-100 hover:border-gray-200 focus:border-primary focus:bg-white focus:outline-none rounded-xl px-4 py-3 text-sm font-inter text-charcoal transition-all placeholder-gray-400"
              />
            </div>
            
            {/* Company */}
            <div className="flex flex-col space-y-2">
              <label htmlFor="company" className="text-xs font-bold text-charcoal uppercase tracking-wider font-inter">
                Company Name
              </label>
              <input
                type="text"
                id="company"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="Acme Corp"
                className="bg-gray-50 border border-gray-100 hover:border-gray-200 focus:border-primary focus:bg-white focus:outline-none rounded-xl px-4 py-3 text-sm font-inter text-charcoal transition-all placeholder-gray-400"
              />
            </div>
          </div>

          {/* Project Type Selection */}
          <div className="flex flex-col space-y-3">
            <span className="text-xs font-bold text-charcoal uppercase tracking-wider font-inter">
              Project Type
            </span>
            <div className="flex flex-wrap gap-2">
              {projectTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFormData({ ...formData, projectType: type })}
                  className={`text-xs font-semibold px-4 py-2 rounded-full border transition-all duration-300 ${
                    formData.projectType === type
                      ? "bg-primary border-primary text-white"
                      : "bg-gray-50 border-gray-100 text-charcoal hover:border-gray-200"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Budget Dropdown */}
          <div className="flex flex-col space-y-2">
            <label htmlFor="budget" className="text-xs font-bold text-charcoal uppercase tracking-wider font-inter">
              Project Budget
            </label>
            <select
              id="budget"
              value={formData.budget}
              onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
              className="bg-gray-50 border border-gray-100 hover:border-gray-200 focus:border-primary focus:bg-white focus:outline-none rounded-xl px-4 py-3 text-sm font-inter text-charcoal transition-all cursor-pointer"
            >
              <option value="" disabled>Select a budget range</option>
              {budgetRanges.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
          </div>

          {/* Message */}
          <div className="flex flex-col space-y-2">
            <label htmlFor="message" className="text-xs font-bold text-charcoal uppercase tracking-wider font-inter">
              Project Description
            </label>
            <textarea
              id="message"
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Tell us about your product goals, technical stack, or timeline requirements..."
              className="bg-gray-50 border border-gray-100 hover:border-gray-200 focus:border-primary focus:bg-white focus:outline-none rounded-xl px-4 py-3 text-sm font-inter text-charcoal transition-all placeholder-gray-400 resize-none"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center bg-primary hover:bg-primary/95 text-white font-semibold py-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 group"
          >
            Send Message
            <Send className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </form>
      )}
    </div>
  );
}
