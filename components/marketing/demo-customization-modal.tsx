"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, Send, Phone, Mail, User, MessageSquare } from "lucide-react";

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DemoCustomizationModal({ isOpen, onClose }: DemoModalProps) {
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    requirements: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/demo-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.name,
          phone: formData.phone,
          email: formData.email,
          requirements: formData.requirements,
          submittedAt: new Date().toISOString()
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Unable to submit request. Please try again.");
      }
      setIsSubmitted(true);
    } catch (err) {
      console.error("Demo submission error:", err);
      setSubmitError(err instanceof Error ? err.message : "Unable to submit request.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setSubmitError("");
    setFormData({ name: "", phone: "", email: "", requirements: "" });
    onClose();
  };

  if (!mounted) return null;

  const modalJSX = (
    <AnimatePresence>
      {isOpen && (
        <div
          onClick={handleReset}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md overflow-y-auto"
          style={{ top: 0, left: 0, right: 0, bottom: 0 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 15 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white rounded-3xl p-7 sm:p-8 max-w-md w-full shadow-2xl overflow-hidden my-auto border border-slate-100 z-[10000]"
          >
            {/* Circular Close Button at Top-Right */}
            <button
              onClick={handleReset}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition-colors shadow-sm cursor-pointer z-20"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            {!isSubmitted ? (
              <div className="text-left space-y-4">
                
                {/* Modal Header */}
                <div>
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                    21-Day Free Demo
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Get a live product walkthrough and 21-day guided trial setup for your sites
                  </p>
                </div>

                {/* Form Inputs */}
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative flex items-center">
                      <User className="absolute left-3.5 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rajesh Sharma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#FF7A00] focus:ring-1 focus:ring-[#FF7A00]"
                      />
                    </div>
                  </div>

                  {/* Phone / Mobile */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Phone / Mobile Number <span className="text-red-500">*</span>
                    </label>
                    <div className="relative flex items-center">
                      <Phone className="absolute left-3.5 h-4 w-4 text-slate-400" />
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#FF7A00] focus:ring-1 focus:ring-[#FF7A00]"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <div className="relative flex items-center">
                      <Mail className="absolute left-3.5 h-4 w-4 text-slate-400" />
                      <input
                        type="email"
                        required
                        placeholder="rajesh@infra.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#FF7A00] focus:ring-1 focus:ring-[#FF7A00]"
                      />
                    </div>
                  </div>

                  {/* Project Requirements / Message Box (Optional) */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Project Requirements / Message <span className="text-slate-400 font-normal">(Optional)</span>
                    </label>
                    <div className="relative flex items-start">
                      <MessageSquare className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                      <textarea
                        rows={2}
                        placeholder="Describe your site details, number of projects, or custom module requirements..."
                        value={formData.requirements}
                        onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#FF7A00] focus:ring-1 focus:ring-[#FF7A00] resize-none"
                      />
                    </div>
                  </div>

                  {submitError && (
                    <p className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                      {submitError}
                    </p>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-xl bg-[#F97316] hover:bg-[#E5532F] text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 mt-2 cursor-pointer disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                        Submitting Demo Form...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" /> Start 21-Day Free Demo ↗
                      </>
                    )}
                  </button>

                </form>

              </div>
            ) : (
              /* Success Confirmation View */
              <div className="py-6 text-center space-y-4">
                <div className="h-16 w-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <h3 className="text-2xl font-black text-slate-900">
                  Demo Call Booked!
                </h3>
                <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed font-normal">
                  Thank you <strong>{formData.name}</strong>! Your demo call request has been received.
                </p>
                <p className="text-[11px] text-slate-400 font-medium">
                  Our construction software specialist will reach out to you via Phone / WhatsApp within 30 minutes.
                </p>
                <button
                  onClick={handleReset}
                  className="mt-4 px-8 py-3 rounded-full bg-[#0F172A] text-white font-bold text-xs hover:bg-[#2563EB] transition-colors shadow-md cursor-pointer"
                >
                  Back to Homepage
                </button>
              </div>
            )}

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  return createPortal(modalJSX, document.body);
}
