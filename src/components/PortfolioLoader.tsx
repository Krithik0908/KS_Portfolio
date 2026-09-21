"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import AITextLoading from "@/components/ui/ai-text-loading";

interface PortfolioLoaderProps {
  onComplete: () => void;
}

const loadingTexts = [
  "Loading...",
  "Developer",
  "Designer",
  "AI Builder",
  "Full-Stack Developer",
  "Welcome...",
];

const normalIntervals = [1000, 500, 500, 500, 500];
const reducedMotionIntervals = [250, 180, 180, 180, 180];

export default function PortfolioLoader({ onComplete }: PortfolioLoaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isFading, setIsFading] = useState(false);
  const intervals = prefersReducedMotion
    ? reducedMotionIntervals
    : normalIntervals;
  const welcomeAt = intervals.reduce((total, duration) => total + duration, 0);
  const holdDuration = prefersReducedMotion ? 250 : 800;
  const fadeDuration = prefersReducedMotion ? 150 : 200;

  useEffect(() => {
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const fadeTimer = window.setTimeout(() => setIsFading(true), welcomeAt + holdDuration);
    const completeTimer = window.setTimeout(
      onComplete,
      welcomeAt + holdDuration + fadeDuration,
    );

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(completeTimer);
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [fadeDuration, holdDuration, onComplete, welcomeAt]);

  return (
    <motion.div
      aria-label="Loading portfolio"
      aria-live="polite"
      className="fixed inset-0 z-[100] flex min-h-screen items-center justify-center overflow-hidden bg-black text-white"
      initial={{ opacity: 1 }}
      animate={{ opacity: isFading ? 0 : 1 }}
      transition={{ duration: fadeDuration / 1000, ease: "easeOut" }}
    >
      <AITextLoading
        texts={loadingTexts}
        intervals={intervals}
        loop={false}
        className="text-3xl sm:text-4xl"
      />
    </motion.div>
  );
}
