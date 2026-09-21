"use client";

import { useState } from "react";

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

function PortfolioContent() {
  return (
    <main className="noise-layer relative isolate min-h-screen overflow-hidden bg-[#05060a] flex flex-col">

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
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading && <PortfolioLoader onComplete={() => setIsLoading(false)} />}
      {!isLoading && <PortfolioContent />}
    </>
  );
}
