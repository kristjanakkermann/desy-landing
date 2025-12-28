"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight, Check, Loader2 } from "lucide-react";

export default function SignupForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !email.includes("@")) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setStatus("success");
      setEmail("");
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Failed to sign up");
    }
  };

  return (
    <section id="signup" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--primary)]/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="gradient-border p-8 sm:p-12 text-center glow-primary"
        >
          {/* Icon */}
          <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] flex items-center justify-center">
            <Mail className="w-8 h-8 text-white" />
          </div>

          {/* Header */}
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Be First to Try <span className="gradient-text">DESY</span>
          </h2>
          <p className="text-lg text-[var(--foreground-muted)] mb-8 max-w-lg mx-auto">
            Join the waitlist and get early access to the AI-powered design system generator built for vibecoders.
          </p>

          {/* Form */}
          {status === "success" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center justify-center gap-3 p-4 bg-[var(--success)]/10 border border-[var(--success)]/20 rounded-xl"
            >
              <div className="w-10 h-10 rounded-full bg-[var(--success)]/20 flex items-center justify-center">
                <Check className="w-5 h-5 text-[var(--success)]" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-[var(--foreground)]">You&apos;re on the list!</p>
                <p className="text-sm text-[var(--foreground-muted)]">We&apos;ll notify you when DESY is ready.</p>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <div className="flex-1 relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 bg-[var(--background)] border border-white/10 rounded-xl text-[var(--foreground)] placeholder:text-[var(--foreground-muted)] focus:outline-none focus:border-[var(--primary)]/50 transition-colors"
                  disabled={status === "loading"}
                />
              </div>
              <motion.button
                type="submit"
                disabled={status === "loading"}
                className="px-6 py-3 bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] rounded-xl text-white font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
                whileHover={{ scale: status === "loading" ? 1 : 1.02 }}
                whileTap={{ scale: status === "loading" ? 1 : 0.98 }}
              >
                {status === "loading" ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    Get Early Access
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </motion.button>
            </form>
          )}

          {/* Error message */}
          {status === "error" && errorMessage && (
            <motion.p
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 text-sm text-[var(--error)]"
            >
              {errorMessage}
            </motion.p>
          )}

          {/* Trust indicators */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-[var(--foreground-muted)]">
            <span className="flex items-center gap-1">
              <Check className="w-4 h-4 text-[var(--success)]" />
              No spam, ever
            </span>
            <span className="flex items-center gap-1">
              <Check className="w-4 h-4 text-[var(--success)]" />
              Unsubscribe anytime
            </span>
            <span className="flex items-center gap-1">
              <Check className="w-4 h-4 text-[var(--success)]" />
              Early access pricing
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
