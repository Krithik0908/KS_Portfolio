"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";
import AITextLoading from "@/components/ui/ai-text-loading";

interface PortfolioLoaderProps {
  onComplete: () => void;
}

interface PortfolioLoaderContextValue {
  hasCompletedLoader: boolean;
  markLoaderComplete: () => void;
}

const PortfolioLoaderContext =
  createContext<PortfolioLoaderContextValue | null>(null);

export function PortfolioLoaderProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [hasCompletedLoader, setHasCompletedLoader] = useState(false);
  const markLoaderComplete = useCallback(
    () => setHasCompletedLoader(true),
    [],
  );
  const value = useMemo(
    () => ({ hasCompletedLoader, markLoaderComplete }),
    [hasCompletedLoader, markLoaderComplete],
  );

  return (
    <PortfolioLoaderContext.Provider value={value}>
      {children}
    </PortfolioLoaderContext.Provider>
  );
}

export function usePortfolioLoader() {
  const context = useContext(PortfolioLoaderContext);

  if (!context) {
    throw new Error(
      "usePortfolioLoader must be used within a PortfolioLoaderProvider",
    );
  }

  return context;
}

const loadingTexts = [
  "Loading...",
  "Software Engineer",
  "Designer",
  "AI Builder",
  "Full-Stack Developer",
  "Welcome...",
];

const normalIntervals = [600, 500, 500, 500, 500];
const reducedMotionIntervals = [250, 180, 180, 180, 180];

export default function PortfolioLoader({ onComplete }: PortfolioLoaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isFading, setIsFading] = useState(false);
  const intervals = prefersReducedMotion
    ? reducedMotionIntervals
    : normalIntervals;
  const welcomeAt = intervals.reduce((total, duration) => total + duration, 0);
  const holdDuration = prefersReducedMotion ? 250 : 350;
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
