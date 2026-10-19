"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface AITextLoadingProps {
  texts?: string[];
  className?: string;
  interval?: number;
  intervals?: number[];
  loop?: boolean;
}

export default function AITextLoading({
  texts = [
    "Loading...",
    "Processing...",
    "Analyzing...",
    "Computing...",
    "Almost...",
  ],
  className,
  interval = 1500,
  intervals,
  loop = true,
}: AITextLoadingProps) {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  useEffect(() => {
    if (!texts.length || (!loop && currentTextIndex === texts.length - 1)) {
      return;
    }

    const duration = intervals?.[currentTextIndex] ?? interval;
    const timer = setTimeout(() => {
      setCurrentTextIndex((prevIndex) => {
        const nextIndex = prevIndex + 1;
        return loop ? nextIndex % texts.length : nextIndex;
      });
    }, duration);

    return () => clearTimeout(timer);
  }, [currentTextIndex, interval, intervals, loop, texts.length]);

  return (
    <div className="flex items-center justify-center p-8">
      <motion.div
        animate={{ opacity: 1 }}
        className="relative w-full px-4 py-2"
        initial={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            animate={{
              opacity: 1,
              y: 0,
              backgroundPosition: ["200% center", "-200% center"],
            }}
            className={cn(
              "flex w-full justify-center whitespace-nowrap bg-[length:200%_100%] bg-gradient-to-r from-white via-neutral-400 to-white bg-clip-text text-center font-display text-3xl font-bold text-transparent",
              className,
            )}
            exit={{ opacity: 0, y: -20 }}
            initial={{ opacity: 0, y: 20 }}
            key={currentTextIndex}
            transition={{
              opacity: { duration: 0.25 },
              y: { duration: 0.25 },
              backgroundPosition: {
                duration: 2.5,
                ease: "linear",
                repeat: Number.POSITIVE_INFINITY,
              },
            }}
          >
            {texts[currentTextIndex]}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
