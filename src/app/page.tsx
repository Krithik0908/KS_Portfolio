"use client";

import { motion, AnimatePresence } from "framer-motion";
import { NavProvider, useNav } from "@/lib/navigation";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import ExperienceSection from "@/components/Experience";
import Certifications from "@/components/Certifications";
import Footer from "@/components/Footer";
import { projects } from "@/lib/projects";
import { experiences } from "@/lib/experience";
import { certifications } from "@/lib/certifications";

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit:    { opacity: 0, y: -16 },
};

const pageTransition = {
  duration: 0.35,
  ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
};

function PortfolioContent() {
  const { activeTab } = useNav();

  return (
    <main className="noise-layer ambient-aurora relative isolate min-h-screen overflow-hidden bg-bg flex flex-col">
      {/* Ambient blobs — always visible */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute top-[28rem] -left-32 h-[24rem] w-[24rem] rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-[-6rem] h-[28rem] w-[28rem] rounded-full bg-amber-400/8 blur-3xl" />
      </div>

      {/* Fixed Navbar */}
      <Navbar />

      {/* Tab content — only one visible at a time */}
      <div className="flex-1 pt-20 overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
          >
            {activeTab === "hero"           && <Hero />}
            {activeTab === "about"          && <About />}
            {activeTab === "skills"         && <Skills />}
            {activeTab === "projects"       && (
              <Projects projects={projects} />
            )}
            {activeTab === "experience"     && <ExperienceSection experiences={experiences} />}
            {activeTab === "certifications" && <Certifications certifications={certifications} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Fixed Footer */}
      <Footer />
    </main>
  );
}

export default function Home() {
  return (
    <NavProvider>
      <PortfolioContent />
    </NavProvider>
  );
}
