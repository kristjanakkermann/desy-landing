"use client";

import { motion } from "framer-motion";
import { Twitter, Github, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--background-secondary)] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] flex items-center justify-center">
                <span className="text-white font-bold text-sm">D</span>
              </div>
              <span className="text-xl font-bold gradient-text">DESY</span>
            </div>
            <p className="text-[var(--foreground-muted)] text-sm max-w-sm">
              AI-powered design system generator for vibecoders. Create coherent, brand-aligned design systems through specialized AI agents.
            </p>
            <div className="flex items-center gap-4 mt-4">
              <motion.a
                href="https://twitter.com/desy_ee"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Twitter size={20} />
              </motion.a>
              <motion.a
                href="https://github.com/desy-ee"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github size={20} />
              </motion.a>
              <motion.a
                href="mailto:hello@desy.ee"
                className="text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail size={20} />
              </motion.a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-[var(--foreground)] mb-4">Product</h4>
            <ul className="space-y-2">
              <li>
                <a href="#how-it-works" className="text-[var(--foreground-muted)] hover:text-[var(--foreground)] text-sm transition-colors">
                  How it Works
                </a>
              </li>
              <li>
                <a href="#what-you-get" className="text-[var(--foreground-muted)] hover:text-[var(--foreground)] text-sm transition-colors">
                  What You Get
                </a>
              </li>
              <li>
                <a href="#artifacts" className="text-[var(--foreground-muted)] hover:text-[var(--foreground)] text-sm transition-colors">
                  Artifacts
                </a>
              </li>
              <li>
                <span className="text-[var(--foreground-muted)] text-sm opacity-50">
                  Pricing (Coming Soon)
                </span>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-[var(--foreground)] mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <a href="/privacy" className="text-[var(--foreground-muted)] hover:text-[var(--foreground)] text-sm transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" className="text-[var(--foreground-muted)] hover:text-[var(--foreground)] text-sm transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[var(--foreground-muted)] text-sm">
            &copy; {currentYear} DESY. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs px-2 py-1 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] border border-[var(--primary)]/20">
              Made in Estonia
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
