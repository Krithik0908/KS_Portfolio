import type { Experience } from "@/lib/experience";
import SectionReveal from "./SectionReveal";
import Timeline from "@/components/ui/timeline-01";

interface ExperienceProps {
  experiences: Experience[];
}

export default function ExperienceSection({ experiences }: ExperienceProps) {
  return (
    <section
      id="experience"
      className="section-padding px-4 sm:px-6 lg:px-8"
      aria-label="Experience and achievements section"
    >
      <div className="max-w-5xl mx-auto">
        <SectionReveal>
          <span className="section-label">Journey</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-3 mb-10">
            Experience & achievements
          </h2>
          <p className="max-w-2xl text-text-secondary text-base sm:text-lg leading-relaxed -mt-4 mb-10">
            A short timeline of study, internships, and competition results that
            shaped how I build and ship software.
          </p>
        </SectionReveal>

        <Timeline experiences={experiences} />
      </div>
    </section>
  );
}
