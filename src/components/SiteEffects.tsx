"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Lenis from "lenis";

export default function SiteEffects() {
  const prefersReducedMotion = useReducedMotion();
  const [isLoaded, setIsLoaded] = useState(false);
  const [pointer, setPointer] = useState({ x: 50, y: 20 });

  useEffect(() => {
    // Disable browser scroll restoration so page always starts at the top
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    const revealTimer = window.setTimeout(() => setIsLoaded(true), 850);
    return () => window.clearTimeout(revealTimer);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      document.body.classList.remove("overflow-hidden");
      document.body.style.overflow = "";
    } else {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.classList.remove("overflow-hidden");
      document.body.style.overflow = "";
    };
  }, [isLoaded]);


  useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      lerp: 0.08,
      wheelMultiplier: 0.9,
      gestureOrientation: "vertical",
    });

    let rafId = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };

    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      setPointer({
        x: (event.clientX / window.innerWidth) * 100,
        y: (event.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  const spotlightStyle = useMemo(
    () => ({
      background: `radial-gradient(circle at ${pointer.x}% ${pointer.y}%, rgba(124, 141, 255, 0.16), transparent 26%), radial-gradient(circle at ${pointer.x}% ${pointer.y}%, rgba(56, 189, 248, 0.08), transparent 36%)`,
    }),
    [pointer],
  );

  return (
    <>
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            key="site-loader"
            className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center bg-black"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <div className="w-full max-w-xs px-6 text-center">
              <motion.div
                className="mx-auto h-px w-full overflow-hidden rounded-full bg-white/10"
                initial={{ opacity: 0.4, scaleX: 0.9 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  className="h-full w-full origin-left bg-gradient-to-r from-accent via-cyan-300 to-purple-400"
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                />
              </motion.div>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.35em] text-text-secondary">
                Loading portfolio
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="spotlight-canvas"
          style={spotlightStyle}
        />
      )}
    </>
  );
}