"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNav, type TabId } from "@/lib/navigation";

const navItems: { label: string; id: TabId }[] = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Certifications", id: "certifications" },
];

export default function Navbar() {
  const { activeTab, setActiveTab } = useNav();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: TabId) => {
    setActiveTab(id);
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];

        if (current?.target.id) {
          setActiveTab(current.target.id as TabId);
        }
      },
      { rootMargin: "-22% 0px -62% 0px", threshold: [0.15, 0.35, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [setActiveTab]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 flex flex-col items-center pt-4" role="banner">
      {/* ── Centered pill ── */}
      <motion.div
        layout
        transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
        className="hidden md:flex items-center gap-1 rounded-full px-2 py-1.5
          border border-white/10
          bg-white/[0.05] backdrop-blur-2xl
          shadow-[0_8px_32px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.07)]"
      >
        {/* Logo — always inside the pill */}
        <button
          id="nav-logo"
          onClick={() => handleNav("hero")}
          className="font-display text-sm font-bold tracking-tight text-text-primary
            hover:text-accent transition-colors px-3 py-1.5 rounded-full
            hover:bg-white/5 select-none"
        >
          KS<span className="text-accent">.</span>
        </button>

        {/* Divider */}
        <span className="h-4 w-px bg-white/10 mx-1" aria-hidden="true" />

        {/* Nav links */}
        <div className="flex items-center gap-0.5">
          {navItems.map((item) => (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              onClick={() => handleNav(item.id)}
              className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium
                transition-colors duration-200 ${
                  activeTab === item.id
                    ? "bg-white/8 text-text-primary"
                    : "text-text-secondary hover:bg-white/5 hover:text-text-primary"
                }`}
            >
              {item.label}
            </button>
          ))}
          {/* Divider before CTA */}
          <span className="h-4 w-px bg-white/10 mx-1" aria-hidden="true" />
        </div>

        {/* Resume CTA — always visible */}
        <a
          id="nav-resume"
          href="/assets/resume/Krithik_S_Resume.pdf"
          download="Krithik_Saravanan_Resume.pdf"
          className="btn-accent text-sm py-1.5 px-4 whitespace-nowrap"
        >
          Resume
        </a>
      </motion.div>

      {/* ── Mobile row (logo left, hamburger right) ── */}
      <div className="md:hidden flex items-center justify-between w-full px-4">
        <button
          onClick={() => handleNav("hero")}
          className="font-display text-base font-bold tracking-tight text-text-primary hover:text-accent transition-colors"
        >
          KS<span className="text-accent">.</span>
        </button>
        <button
          id="nav-mobile-toggle"
          className="w-10 h-10 flex flex-col items-center justify-center gap-1.5
            rounded-full border border-white/8 bg-white/4 text-text-secondary
            transition-colors hover:text-text-primary"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          <motion.span animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }} className="w-5 h-px bg-current block" transition={{ duration: 0.2 }} />
          <motion.span animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }} className="w-5 h-px bg-current block" transition={{ duration: 0.2 }} />
          <motion.span animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }} className="w-5 h-px bg-current block" transition={{ duration: 0.2 }} />
        </button>
      </div>

      {/* ── Mobile dropdown ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden w-full overflow-hidden border-b border-white/8 bg-bg/95 backdrop-blur-2xl"
          >
            <nav className="flex flex-col px-4 py-4 gap-3" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`rounded-2xl border px-3 py-3 text-sm font-medium text-left transition-colors ${
                    activeTab === item.id
                      ? "border-white/10 bg-white/8 text-text-primary"
                      : "border-transparent text-text-secondary hover:border-white/8 hover:bg-white/5 hover:text-text-primary"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <a
                href="/assets/resume/Krithik_S_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent text-sm text-center mt-1"
                onClick={() => setMobileOpen(false)}
              >
                Resume
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
