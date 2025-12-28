"use client";

import { motion } from "framer-motion";
import WizardPreview from "./WizardPreview";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-24 pb-16 overflow-hidden">
      {/* Background shapes - flat colors */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 -left-20 w-64 h-64 bg-[var(--primary)] rounded-full opacity-10 blur-3xl" />
        <div className="absolute bottom-20 -right-20 w-64 h-64 bg-[var(--highlight)] rounded-full opacity-10 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--primary)]/10 border border-[var(--primary)]/30 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[var(--success)] animate-pulse" />
              <span className="text-sm text-[var(--foreground-muted)]">Now accepting early access signups</span>
            </motion.div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Design Systems That{" "}
              <span className="text-[var(--primary)]">Actually</span>{" "}
              <span className="text-[var(--accent)]">Work</span>{" "}
              <span className="text-[var(--highlight)]">Together</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-[var(--foreground-muted)] mb-8 max-w-lg">
              Stop fighting AI-generated components that look &quot;off&quot;. DESY creates coherent, brand-aligned design systems through{" "}
              <span className="text-[var(--foreground)]">specialized AI agents</span>.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 mb-8">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-[var(--primary)]">35+</span>
                <span className="text-sm text-[var(--foreground-muted)]">Design Artifacts</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-[var(--accent)]">1</span>
                <span className="text-sm text-[var(--foreground-muted)]">Coherent System</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-[var(--highlight)]">0</span>
                <span className="text-sm text-[var(--foreground-muted)]">Design Skills Needed</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <motion.a
                href="#signup"
                className="px-6 py-3 bg-[var(--highlight)] rounded-lg text-white font-semibold hover:opacity-90 transition-opacity"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Get Early Access
              </motion.a>
              <motion.a
                href="#how-it-works"
                className="px-6 py-3 border border-white/20 rounded-lg text-[var(--foreground)] font-semibold hover:bg-white/5 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                See How It Works
              </motion.a>
            </div>
          </motion.div>

          {/* Right: Wizard Preview */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:pl-8"
          >
            <WizardPreview />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
