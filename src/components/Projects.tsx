"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import type { Project } from "@/lib/projects";
import SectionReveal from "./SectionReveal";
import { HoverButton } from "./ui/hover-glow-button";

interface ProjectsProps {
  projects: Project[];
}

const statusConfig = {
  live: {
    label: "Live",
    className: "text-green-400 bg-green-400/10",
    dot: "bg-green-400",
  },
  "in-progress": {
    label: "In Progress",
    className: "text-amber-400 bg-amber-400/10",
    dot: "bg-amber-400",
  },
  archived: {
    label: "Archived",
    className: "text-text-secondary bg-white/5",
    dot: "bg-text-secondary",
  },
};

export function FeaturedProjectCard({ project }: { project: Project }) {
  const innerRef = useRef<HTMLDivElement>(null);
  const isHoveredRef = useRef(false);
  const scrollPctRef = useRef(0);
  const lastTimeRef = useRef<number | null>(null);
  const rafRef = useRef<number>(0);
  const MAX = 10;

  // Cinematic Auto-scroll via rAF
  useEffect(() => {
    const SPEED = 2; // slow pan

    const tick = (time: number) => {
      if (lastTimeRef.current === null) lastTimeRef.current = time;
      const dt = (time - lastTimeRef.current) / 1000;
      lastTimeRef.current = time;

      if (!isHoveredRef.current) {
        scrollPctRef.current += SPEED * dt;
        if (scrollPctRef.current > MAX) scrollPctRef.current = 0;
        if (innerRef.current) {
          innerRef.current.style.transform = `translateY(-${scrollPctRef.current}%)`;
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const handleMouseEnter = () => {
    isHoveredRef.current = true;
    // Smoothly snap back to 0 so they can reach the real bottom natively
    if (innerRef.current) {
      innerRef.current.style.transition = 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
      innerRef.current.style.transform = `translateY(0%)`;
    }
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
    lastTimeRef.current = null;
    // Remove transition so rAF can take over instantly again
    if (innerRef.current) {
      setTimeout(() => {
        if (innerRef.current && !isHoveredRef.current) {
          innerRef.current.style.transition = 'none';
        }
      }, 500);
    }
  };

  return (
    <SectionReveal delay={0.08}>
      <div className="relative mb-12">
        <div className="card-surface featured-project-card rounded-[2rem] p-6 sm:p-8 lg:p-10 border border-white/10 overflow-hidden">
          
          {/* Top: project info + sidebar */}
          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            {/* Left — main content */}
            <div>
              <span className="tag">Featured project</span>
              <h3 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
                {project.name}
              </h3>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-accent inline-flex items-center gap-2 text-sm"
                  >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    Live demo
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost inline-flex items-center gap-2 text-sm"
                  >
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    GitHub
                  </a>
                )}
              </div>
            </div>

            {/* Right — sidebar */}
            <div className="self-start rounded-2xl bg-white/[0.03] p-5 space-y-4">
              <div className="pl-3 border-l-2 border-white/50">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-secondary mb-1">Status</p>
                <p className="text-base font-semibold text-text-primary">
                  {project.status === "live"
                    ? "Live and shipping"
                    : project.status === "in-progress"
                      ? "Actively being built"
                      : "Archived but documented"}
                </p>
              </div>

              <div className="pl-3 border-l-2 border-white/10">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-secondary mb-1">Build type</p>
                <p className="text-base font-semibold text-text-primary">
                  {project.type === "solo" ? "Solo product" : "Team product"}
                </p>
              </div>

              {project.highlights?.slice(0, 3).map((highlight) => (
                <div key={highlight} className="pl-3 border-l-2 border-white/10">
                  <p className="text-sm leading-relaxed text-text-secondary">{highlight}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom: Code + MacBook */}
          <div className="mt-12 pt-12 border-t border-white/10">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:items-center">

              {/* Left side: code blocks */}
              <div className="relative font-mono text-[11px] sm:text-xs text-text-secondary leading-relaxed">
                <div className="mb-6">
                  <span className="text-accent">{'// Step 1: Initialize Multi-Agent System'}</span>
                  <div className="mt-3 rounded-lg bg-white/5 p-3.5 border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                    <code className="text-emerald-400">
                      {'const agentConfig = {'}<br/>
                      {'  llm: "Groq_LLaMA_3.3_70B",'}<br/>
                      {'  role: "Procurement_Specialist",'}<br/>
                      {'  tasks: ["RFQ_Generation", "Risk_Analysis"]'}<br/>
                      {'};'}
                    </code>
                  </div>
                </div>

                <div className="mb-6">
                  <span className="text-accent">{'// Step 2: Stream Live Intelligence'}</span>
                  <div className="mt-3 rounded-lg bg-white/5 p-3.5 border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                    <code className="text-cyan-400">
                      {'await pipeline.execute({'}<br/>
                      {'  input: vendorData,'}<br/>
                      {'  stream: true,'}<br/>
                      {'  onTick: updateUI()'}<br/>
                      {'});'}
                    </code>
                  </div>
                </div>

                <div>
                  <span className="text-accent">{'// Step 3: Sync to Database'}</span>
                  <div className="mt-3 rounded-lg bg-white/5 p-3.5 border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                    <code className="text-amber-400">
                      {'db.collection("rfq_insights").insertOne({'}<br/>
                      {'  status: "Optimized",'}<br/>
                      {'  timestamp: Date.now()'}<br/>
                      {'});'}
                    </code>
                  </div>
                </div>
              </div>

              {/* Right side: MacBook-style frame — static, no scroll-linked animations */}
              <div className="relative w-full rounded-xl border border-white/10 bg-[#0a0a0a] shadow-[0_20px_60px_rgba(0,0,0,0.5)] overflow-hidden">
                {/* Browser chrome */}
                <div className="flex items-center gap-2 border-b border-white/10 bg-[#1e1e1e] px-4 py-2.5">
                  <div className="flex gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-[#FF5F56]" />
                    <div className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
                    <div className="h-3 w-3 rounded-full bg-[#27C93F]" />
                  </div>
                  <div className="mx-auto flex h-5 w-48 items-center justify-center rounded bg-black/50 text-[10px] text-white/50">
                    procure-iq-five.vercel.app
                  </div>
                  <div className="w-10" />
                </div>

                {/* 16:9 viewport — fully interactive native iframe */}
                <div
                  className="relative w-full overflow-hidden bg-[#050505]"
                  style={{ aspectRatio: "16/9" }}
                  data-lenis-prevent="true"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  {/* Scaled-down 2x container so the site renders at full resolution */}
                  <div
                    className="absolute top-0 left-0 w-[200%] h-[200%] origin-top-left"
                    style={{ transform: "scale(0.5)" }}
                  >
                    <div
                      ref={innerRef}
                      className="absolute top-0 left-0 w-full h-full will-change-transform"
                    >
                      <iframe
                        src="https://procure-iq-five.vercel.app/"
                        className="w-full h-full border-0"
                        title="ProcureIQ Live Preview"
                        loading="lazy"
                        sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                      />
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}


export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const status = statusConfig[project.status];

  return (
    <SectionReveal delay={index * 0.1}>
      <div
        className="card-surface overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-border-hover)]"
        style={{
          boxShadow: isExpanded ? "var(--glow-accent)" : "none",
        }}
      >
        {/* Card header — always visible */}
        <button
          id={`project-card-${project.name.toLowerCase().replace(/\s+/g, "-")}`}
          className="w-full p-6 text-left group"
          onClick={() => setIsExpanded((v) => !v)}
          aria-expanded={isExpanded}
          aria-controls={`project-details-${project.name}`}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              {/* Status + name row */}
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span
                  className={`inline-flex items-center gap-1.5 font-mono text-xs font-medium px-2.5 py-0.5 rounded-full ${status.className}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                  {status.label}
                </span>
                {project.type && (
                  <span className="font-mono text-xs text-text-secondary/70 px-2 py-0.5 rounded-full bg-white/[0.04]">
                    {project.type === "solo" ? "Solo" : "Team"}
                  </span>
                )}
                {project.period && (
                  <span className="font-mono text-xs text-text-secondary">
                    {project.period}
                  </span>
                )}
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-text-primary group-hover:text-accent transition-colors duration-200">
                {project.name}
              </h3>

              {/* Short description preview */}
              {!isExpanded && (
                <p className="text-text-secondary text-sm mt-2 line-clamp-2 leading-relaxed">
                  {project.description}
                </p>
              )}
            </div>

            {/* Expand chevron */}
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.25 }}
              className="flex-shrink-0 mt-1"
            >
              <svg
                className="w-5 h-5 text-text-secondary group-hover:text-accent transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </motion.div>
          </div>

          {/* Tech stack pills — always visible */}
          <div className="flex flex-wrap gap-2 mt-4">
            {project.techStack.map((tech) => (
              <span key={tech} className="tag">
                {tech}
              </span>
            ))}
          </div>
        </button>

        {/* Expandable details */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              id={`project-details-${project.name}`}
              key="details"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="overflow-hidden"
            >
              <div className="px-6 pb-6 pt-2 space-y-5">
                {/* Full description */}
                <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
                  {project.description}
                </p>

                {/* Highlights */}
                {project.highlights && (
                  <div>
                    <h4 className="font-display text-xs font-semibold text-text-secondary uppercase tracking-wider mb-3">
                      Highlights
                    </h4>
                    <ul className="space-y-2">
                      {project.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 text-sm text-text-secondary"
                        >
                          <span className="text-accent mt-1 flex-shrink-0">▸</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Links */}
                <div className="flex flex-wrap gap-3 pt-1">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      id={`project-live-${project.name.toLowerCase()}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-accent text-sm inline-flex items-center gap-2"
                    >
                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                      Live demo
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      id={`project-github-${project.name.toLowerCase()}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost text-sm inline-flex items-center gap-2"
                    >
                      <svg
                        className="w-3.5 h-3.5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SectionReveal>
  );
}

function ProjectGalleryCarousel({ projects }: { projects: Project[] }) {
  const [activeIndex, setActiveIndex] = useState(1);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  if (!projects.length) return null;

  const previous = () => setActiveIndex((index) => (index - 1 + projects.length) % projects.length);
  const next = () => setActiveIndex((index) => (index + 1) % projects.length);

  return (
    <SectionReveal>
      <div className="mt-12">
        <div className="mb-6 flex items-center justify-between">
          <div>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={previous} aria-label="Previous project" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-text-secondary transition-colors hover:border-accent hover:text-white">
              <span aria-hidden="true">&#8592;</span>
            </button>
            <button type="button" onClick={next} aria-label="Next project" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-text-secondary transition-colors hover:border-accent hover:text-white">
              <span aria-hidden="true">&#8594;</span>
            </button>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {projects.map((project, index) => {
            const isActive = index === activeIndex;
            const href = project.liveUrl ?? project.githubUrl ?? "#";

            const isExpanded = expandedIndex === index;

            return (
              <motion.article
                layout
                transition={{
                  layout: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                }}
                key={project.name}
                onMouseEnter={() => setActiveIndex(index)}
                className={`group/card relative overflow-hidden rounded-2xl border border-white/15 bg-black transition-all duration-500 ${isExpanded ? "min-h-[310px] md:min-h-[350px]" : "h-[310px] md:h-[350px]"} ${isActive ? "md:-translate-y-2 md:shadow-[0_24px_70px_rgba(0,0,0,0.35)]" : ""}`}
              >
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={`Visit ${project.name} project`}
                  className={`group absolute inset-x-0 top-0 block overflow-hidden transition-all duration-500 ${isExpanded ? "h-[155px] md:h-[175px]" : isActive ? "h-1/2" : "h-full"}`}
                  style={{
                    backgroundImage: project.thumbnail
                      ? `url("${project.thumbnail}")`
                      : undefined,
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 font-display text-5xl font-bold tracking-[-0.08em] text-white/25">0{index + 2}</div>
                  <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-black/50 text-white/80 transition-transform duration-500 group-hover:-rotate-45">&#8599;</span>
                </a>
                <motion.div
                  layout
                  transition={{
                    layout: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                  }}
                  className={`z-10 flex flex-col justify-center bg-black/95 px-5 backdrop-blur-md ${
                    isExpanded
                      ? "relative mt-[155px] min-h-[155px] py-5 md:mt-[175px] md:min-h-[175px]"
                      : `absolute inset-x-0 bottom-0 h-1/2 ${
                          isActive
                            ? "translate-y-0 opacity-100"
                            : "translate-y-full opacity-0"
                        }`
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="font-display text-xl font-semibold text-text-primary hover:text-white"
                    >
                      {project.name}
                    </a>
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={`project-description-${index}`}
                      aria-label={`${isExpanded ? "Collapse" : "Expand"} ${project.name} details`}
                      onClick={() => setExpandedIndex(isExpanded ? null : index)}
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/20 text-white/80 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <span
                        aria-hidden="true"
                        className={`transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
                      >
                        &#8595;
                      </span>
                    </button>
                  </div>
                  <motion.p
                    layout
                    transition={{
                      layout: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                    }}
                    id={`project-description-${index}`}
                    className={`mt-2 text-sm leading-relaxed text-text-secondary ${
                      isExpanded ? "" : "line-clamp-2"
                    }`}
                  >
                    {project.description}
                  </motion.p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="tag text-[0.6rem]"
                        style={{
                          color: "var(--color-text-primary)",
                          borderColor: "rgba(255,255,255,0.2)",
                          background: "rgba(255,255,255,0.05)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </SectionReveal>
  );
}

export default function Projects({ projects }: ProjectsProps) {
  const router = useRouter();

  return (
    <section
      id="projects"
      className="relative px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-20"
      style={{ scrollMarginTop: "7rem" }}
      aria-label="Projects section"
    >
      <div className="max-w-5xl mx-auto">
        <SectionReveal>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <span className="section-label">Work</span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-3">
                Projects
              </h2>
            </div>
            {projects[0] ? (
              <HoverButton
                onClick={() => router.push("/featured-project")}
                glowColor="#7c8dff"
                backgroundColor="rgba(255,255,255,0.06)"
                className="border border-white/10"
              >
                Featured project <span aria-hidden="true" className="ml-2">&#8599;</span>
              </HoverButton>
            ) : null}
          </div>
          <p className="max-w-2xl text-text-secondary text-base sm:text-lg leading-relaxed mt-4 mb-10">
            A mix of shipped products and active builds, with a focus on
            useful AI, responsive interfaces, and clean product thinking.
          </p>
        </SectionReveal>

        <ProjectGalleryCarousel projects={projects.slice(1)} />
      </div>
    </section>
  );
}
