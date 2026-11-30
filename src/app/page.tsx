"use client";

import { useEffect } from "react";

import Hero from "@/components/Hero";
import PortfolioLoader from "@/components/PortfolioLoader";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import ExperienceSection from "@/components/Experience";
import Certifications from "@/components/Certifications";
import Footer from "@/components/Footer";
import { projects } from "@/lib/projects";
import { experiences } from "@/lib/experience";
import { certifications } from "@/lib/certifications";
import { usePortfolioLoader } from "@/components/PortfolioLoader";

function PortfolioContent() {
  return (
    <main id="top" className="noise-layer relative isolate min-h-screen overflow-x-clip bg-[#05060a] flex flex-col">

      <div className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects projects={projects} />
        <ExperienceSection experiences={experiences} />
        <Certifications certifications={certifications} />
      </div>

      <Footer />
    </main>
  );
}

export default function Home() {
  const { hasCompletedLoader, markLoaderComplete } = usePortfolioLoader();

  useEffect(() => {
    if (!hasCompletedLoader || window.location.hash !== "#projects") return;

    const frame = window.requestAnimationFrame(() => {
      document.getElementById("projects")?.scrollIntoView({
        behavior: "instant",
        block: "start",
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [hasCompletedLoader]);

  return (
    <>
      {!hasCompletedLoader && (
        <PortfolioLoader onComplete={markLoaderComplete} />
      )}
      {hasCompletedLoader && <PortfolioContent />}
    </>
  );
}
