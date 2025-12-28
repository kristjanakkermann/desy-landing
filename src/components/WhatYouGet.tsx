"use client";

import { motion } from "framer-motion";
import { FileCode, Blocks, Copy, Check } from "lucide-react";
import { useState } from "react";

const designSystemPreview = `# Brand Design System

## Foundations

### Colors
- Primary: #4164FF (Electric Sapphire)
- Secondary: #7CC3FF (Maya Blue)
- Accent: #FFBA25 (Sunflower Gold)
- Highlight: #FE6237 (Tiger Flame)

### Typography
- Heading: Geist Sans, 700
- Body: Geist Sans, 400
- Mono: Geist Mono, 400

### Spacing Scale
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- 2xl: 48px

## Components

### Button
- Sizes: sm, md, lg
- Variants: primary, secondary, ghost
- States: default, hover, active, disabled

### Input
- Variants: default, error, success
- With label, helper text, icons

... and 30+ more artifacts`;

const componentPreview = `// Button.tsx
export function Button({
  variant = "primary",
  size = "md",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "rounded-lg font-semibold",
        variants[variant],
        sizes[size]
      )}
      {...props}
    >
      {children}
    </button>
  );
}`;

export default function WhatYouGet() {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section id="what-you-get" className="py-24 bg-[var(--background-secondary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            What You <span className="text-[var(--accent)]">Get</span>
          </h2>
          <p className="text-lg text-[var(--foreground-muted)] max-w-2xl mx-auto">
            Two powerful outputs that make AI coding agents actually understand your design system.
          </p>
        </motion.div>

        {/* Two column layout */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* designsystems.md */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="simple-card p-6 border-2 border-[var(--primary)]"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[var(--primary)]/20 flex items-center justify-center">
                  <FileCode className="w-5 h-5 text-[var(--primary)]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--foreground)]">designsystems.md</h3>
                  <p className="text-sm text-[var(--foreground-muted)]">For AI coding agents</p>
                </div>
              </div>
              <button
                onClick={() => handleCopy(designSystemPreview, "ds")}
                className="p-2 hover:bg-white/5 rounded-lg transition-colors"
              >
                {copied === "ds" ? (
                  <Check className="w-4 h-4 text-[var(--success)]" />
                ) : (
                  <Copy className="w-4 h-4 text-[var(--foreground-muted)]" />
                )}
              </button>
            </div>
            <div className="bg-[var(--background)] rounded-lg p-4 font-mono text-sm overflow-auto max-h-80">
              <pre className="text-[var(--foreground-muted)] whitespace-pre-wrap">
                {designSystemPreview}
              </pre>
            </div>
            <p className="mt-4 text-sm text-[var(--foreground-muted)]">
              A single markdown file that AI agents like Claude, Cursor, and Copilot can reference to maintain design consistency across your entire codebase.
            </p>
          </motion.div>

          {/* Component Library */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="simple-card p-6 border-2 border-[var(--highlight)]"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[var(--highlight)]/20 flex items-center justify-center">
                  <Blocks className="w-5 h-5 text-[var(--highlight)]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--foreground)]">Component Library</h3>
                  <p className="text-sm text-[var(--foreground-muted)]">React + Tailwind code</p>
                </div>
              </div>
              <button
                onClick={() => handleCopy(componentPreview, "comp")}
                className="p-2 hover:bg-white/5 rounded-lg transition-colors"
              >
                {copied === "comp" ? (
                  <Check className="w-4 h-4 text-[var(--success)]" />
                ) : (
                  <Copy className="w-4 h-4 text-[var(--foreground-muted)]" />
                )}
              </button>
            </div>
            <div className="bg-[var(--background)] rounded-lg p-4 font-mono text-sm overflow-auto max-h-80">
              <pre className="text-[var(--foreground-muted)] whitespace-pre-wrap">
                {componentPreview}
              </pre>
            </div>
            <p className="mt-4 text-sm text-[var(--foreground-muted)]">
              Download individual components or the entire library. Each component follows your design system tokens for perfect consistency.
            </p>

            {/* Preview components */}
            <div className="mt-4 p-4 bg-[var(--background)] rounded-lg">
              <p className="text-xs text-[var(--foreground-muted)] mb-3">Live preview:</p>
              <div className="flex flex-wrap gap-2">
                <button className="px-4 py-2 bg-[var(--primary)] text-white rounded-lg text-sm font-semibold">
                  Primary
                </button>
                <button className="px-4 py-2 bg-[var(--highlight)] text-white rounded-lg text-sm font-semibold">
                  Secondary
                </button>
                <button className="px-4 py-2 border border-white/20 text-[var(--foreground)] rounded-lg text-sm font-semibold">
                  Ghost
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
