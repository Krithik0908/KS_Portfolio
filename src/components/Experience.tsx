import type { Experience } from "@/lib/experience";
import SectionReveal from "./SectionReveal";

interface ExperienceProps {
  experiences: Experience[];
}

const typeConfig = {
  education: {
    icon: "🎓",
    accentClass: "border-blue-500/40 bg-blue-500/10 text-blue-400",
    dotClass: "bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.5)]",
    lineClass: "from-blue-500/40",
  },
  work: {
    icon: "💼",
    accentClass: "border-accent/40 bg-accent/10 text-accent",
    dotClass: "bg-accent shadow-[0_0_12px_rgba(91,110,245,0.5)]",
    lineClass: "from-accent/40",
  },
  achievement: {
    icon: "⚡",
    accentClass: "border-amber-500/40 bg-amber-500/10 text-amber-400",
    dotClass: "bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.5)]",
    lineClass: "from-amber-400/40",
  },
};

function TimelineItem({
  experience,
  index,
  isLast,
}: {
  experience: Experience;
  index: number;
  isLast: boolean;
}) {
  const config = typeConfig[experience.type];

  return (
    <SectionReveal delay={index * 0.12}>
      <div className="relative flex gap-6 sm:gap-8">
        {/* Timeline line + dot */}
        <div className="flex flex-col items-center flex-shrink-0">
          <div
            className={`w-3 h-3 rounded-full mt-1.5 flex-shrink-0 ${config.dotClass}`}
          />
          {!isLast && (
            <div
              className={`w-px flex-1 mt-2 bg-gradient-to-b ${config.lineClass} to-transparent min-h-[3rem]`}
            />
          )}
        </div>

        {/* Content */}
        <div className="pb-10 flex-1 min-w-0">
          {/* Period */}
          <span className="font-mono text-xs text-text-secondary tracking-wider">
            {experience.period}
          </span>

          {/* Title */}
          <h3 className="font-display text-lg sm:text-xl font-bold text-text-primary mt-1 mb-0.5">
            {experience.title}
          </h3>

          {/* Organisation + location */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-accent text-sm font-medium">
              {experience.organisation}
            </span>
            {experience.location && (
              <>
                <span className="text-border">·</span>
                <span className="text-text-secondary text-xs font-mono">
                  {experience.location}
                </span>
              </>
            )}
          </div>

          {/* Card */}
          <div className="card-surface p-5">
            <p className="text-text-secondary text-sm sm:text-base leading-relaxed mb-4">
              {experience.description}
            </p>

            {experience.highlights && (
              <ul className="space-y-1.5 mb-4">
                {experience.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2 text-sm text-text-secondary"
                  >
                    <span className="text-accent mt-1 flex-shrink-0 text-xs">▸</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            )}

            {experience.tags && (
              <div className="flex flex-wrap gap-2">
                {experience.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </SectionReveal>
  );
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

        <div className="max-w-2xl">
          {experiences.map((exp, index) => (
            <TimelineItem
              key={exp.id}
              experience={exp}
              index={index}
              isLast={index === experiences.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
