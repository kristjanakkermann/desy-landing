"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Palette, Type, Layout, Box, Check, ArrowRight, Sparkles } from "lucide-react";

const wizardSteps = [
  {
    id: "colors",
    title: "Color Palette",
    icon: Palette,
    description: "AI generates semantic color tokens",
    color: "#4164FF",
    preview: (
      <div className="flex gap-2">
        <div className="w-8 h-8 rounded-lg bg-[#4164FF]" title="Primary" />
        <div className="w-8 h-8 rounded-lg bg-[#7CC3FF]" title="Secondary" />
        <div className="w-8 h-8 rounded-lg bg-[#FFBA25]" title="Accent" />
        <div className="w-8 h-8 rounded-lg bg-[#FE6237]" title="Highlight" />
        <div className="w-8 h-8 rounded-lg bg-[#22c55e]" title="Success" />
      </div>
    ),
  },
  {
    id: "typography",
    title: "Typography",
    icon: Type,
    description: "Font scales & text styles",
    color: "#7CC3FF",
    preview: (
      <div className="space-y-1">
        <p className="text-lg font-bold text-white">Heading</p>
        <p className="text-sm text-slate-300">Body text example</p>
        <p className="text-xs text-slate-500">Caption style</p>
      </div>
    ),
  },
  {
    id: "spacing",
    title: "Spacing & Grid",
    icon: Layout,
    description: "Consistent spacing tokens",
    color: "#FFBA25",
    preview: (
      <div className="flex items-end gap-1">
        <div className="w-4 h-2 bg-[#FFBA25]/50 rounded-sm" />
        <div className="w-4 h-4 bg-[#FFBA25]/60 rounded-sm" />
        <div className="w-4 h-6 bg-[#FFBA25]/70 rounded-sm" />
        <div className="w-4 h-8 bg-[#FFBA25]/80 rounded-sm" />
        <div className="w-4 h-10 bg-[#FFBA25] rounded-sm" />
      </div>
    ),
  },
  {
    id: "components",
    title: "Components",
    icon: Box,
    description: "Buttons, inputs, cards & more",
    color: "#FE6237",
    preview: (
      <div className="flex gap-2 items-center">
        <button className="px-3 py-1.5 bg-[#4164FF] text-white text-xs rounded-md">Button</button>
        <div className="px-2 py-1 bg-slate-800 text-slate-300 text-xs rounded border border-slate-600">Input</div>
      </div>
    ),
  },
];

export default function WizardPreview() {
  const [activeStep, setActiveStep] = useState(0);
  const [completed, setCompleted] = useState<number[]>([]);

  const handleNext = () => {
    if (activeStep < wizardSteps.length - 1) {
      setCompleted([...completed, activeStep]);
      setActiveStep(activeStep + 1);
    } else {
      setCompleted([]);
      setActiveStep(0);
    }
  };

  return (
    <div className="simple-card p-6 border-2 border-[var(--primary)]">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[var(--accent)]" />
          <span className="font-semibold text-[var(--foreground)]">DESY Wizard</span>
        </div>
        <span className="text-xs text-[var(--foreground-muted)]">
          Step {activeStep + 1} of {wizardSteps.length}
        </span>
      </div>

      {/* Progress bar */}
      <div className="flex gap-2 mb-6">
        {wizardSteps.map((step, index) => (
          <div
            key={step.id}
            className="h-1 flex-1 rounded-full transition-colors"
            style={{
              backgroundColor: index <= activeStep ? step.color : "rgba(255,255,255,0.1)",
            }}
          />
        ))}
      </div>

      {/* Step navigation */}
      <div className="flex gap-2 mb-6">
        {wizardSteps.map((step, index) => {
          const Icon = step.icon;
          const isActive = index === activeStep;
          const isCompleted = completed.includes(index);

          return (
            <button
              key={step.id}
              onClick={() => setActiveStep(index)}
              className="flex items-center justify-center w-10 h-10 rounded-lg transition-all"
              style={{
                backgroundColor: isActive
                  ? step.color
                  : isCompleted
                  ? "rgba(34, 197, 94, 0.2)"
                  : "rgba(255,255,255,0.05)",
                color: isActive ? "#fff" : isCompleted ? "#22c55e" : "#9ca3af",
              }}
            >
              {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
            </button>
          );
        })}
      </div>

      {/* Current step content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStep}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="bg-[var(--background)]/50 rounded-lg p-4 mb-6"
        >
          <h3 className="font-semibold text-[var(--foreground)] mb-1">
            {wizardSteps[activeStep].title}
          </h3>
          <p className="text-sm text-[var(--foreground-muted)] mb-4">
            {wizardSteps[activeStep].description}
          </p>
          <div className="bg-[var(--background-secondary)] rounded-lg p-3">
            {wizardSteps[activeStep].preview}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Action button */}
      <motion.button
        onClick={handleNext}
        className="w-full py-3 rounded-lg text-white font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
        style={{ backgroundColor: wizardSteps[activeStep].color }}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        {activeStep < wizardSteps.length - 1 ? (
          <>
            Generate & Continue
            <ArrowRight className="w-4 h-4" />
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4" />
            Export Design System
          </>
        )}
      </motion.button>
    </div>
  );
}
