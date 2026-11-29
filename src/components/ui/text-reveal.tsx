"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

import { cn } from "@/lib/utils";

interface TextRevealByWordProps {
  text: string;
  className?: string;
  children?: ReactNode;
}

function TextRevealByWord({
  text,
  className,
  children,
}: TextRevealByWordProps) {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: targetRef });
  const reduceMotion = useReducedMotion();
  const words = text.trim().split(/\s+/);

  return (
    <div ref={targetRef} className={cn("relative z-0 min-h-[200vh]", className)}>
      <div className="sticky top-0 mx-auto flex min-h-screen max-w-5xl items-start bg-transparent px-4 pb-16 pt-20 sm:px-8 sm:pt-24">
        <div className="w-full">
          <p className="mb-8 flex flex-wrap p-2 text-lg font-bold leading-relaxed md:p-6 md:text-xl lg:p-8 lg:text-2xl">
            {words.map((word, index) => {
              const start = index / words.length;
              const end = start + 1 / words.length;

              return (
                <Word
                  key={`${word}-${index}`}
                  progress={scrollYProgress}
                  range={[start, end]}
                  reduceMotion={Boolean(reduceMotion)}
                >
                  {word}
                  {index < words.length - 1 ? " " : ""}
                </Word>
              );
            })}
          </p>
          {children}
        </div>
      </div>
    </div>
  );
}

interface WordProps {
  children: ReactNode;
  progress: MotionValue<number>;
  range: [number, number];
  reduceMotion: boolean;
}

function Word({ children, progress, range, reduceMotion }: WordProps) {
  const opacity = useTransform(
    progress,
    range,
    reduceMotion ? [1, 1] : [0.2, 1],
  );

  return (
    <span className="relative mx-1 lg:mx-2.5">
      <span aria-hidden="true" className="absolute opacity-30">
        {children}
      </span>
      <motion.span style={{ opacity }} className="text-white">
        {children}
      </motion.span>
    </span>
  );
}

export { TextRevealByWord };
