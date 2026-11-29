import {
  Building2,
  Calendar,
  GraduationCap,
  Trophy,
} from "lucide-react";
import type { Experience } from "@/lib/experience";
import { Badge } from "@/components/ui/badge";
import SectionReveal from "@/components/SectionReveal";

interface TimelineProps {
  experiences: Experience[];
}

const experienceIcons = {
  education: GraduationCap,
  work: Building2,
  achievement: Trophy,
};

const experienceStyles = {
  education: "bg-blue-400/10 text-blue-300",
  work: "bg-accent/10 text-accent",
  achievement: "bg-amber-400/10 text-amber-300",
};

export default function Timeline({ experiences }: TimelineProps) {
  if (!experiences.length) return null;

  return (
    <div className="mx-auto max-w-2xl px-1 py-4 sm:px-6 sm:py-8">
      <div className="relative ml-3">
        <div
          aria-hidden="true"
          className="absolute bottom-3 left-0 top-4 border-l-2 border-white/10"
        />

        {experiences.map((experience, index) => {
          const Icon = experienceIcons[experience.type];

          return (
            <SectionReveal key={experience.id} delay={index * 0.1}>
              <article
                className={`relative pl-8 ${
                  index === experiences.length - 1 ? "pb-0" : "pb-6"
                }`}
              >
                <div
                  aria-hidden="true"
                  className="absolute left-px top-3 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-accent bg-[#05060a] ring-8 ring-[#05060a]"
                />

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                        experienceStyles[experience.type]
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-text-primary">
                        {experience.organisation}
                      </p>
                      {experience.location && (
                        <p className="text-sm text-text-secondary">
                          {experience.location}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-[-0.01em] text-text-primary">
                      {experience.title}
                    </h3>
                    <div className="mt-2 flex items-center gap-2 text-sm text-text-secondary">
                      <Calendar className="h-4 w-4" aria-hidden="true" />
                      <span>{experience.period}</span>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
                    {experience.description}
                  </p>

                  {experience.certificateUrl && (
                    <a
                      href={experience.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit items-center gap-2 text-sm font-medium text-text-primary underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                    >
                      View certificate
                      <span aria-hidden="true">&#8599;</span>
                    </a>
                  )}

                  {experience.highlights && (
                    <ul className="space-y-2 text-sm text-text-secondary">
                      {experience.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-2">
                          <span
                            aria-hidden="true"
                            className="text-accent"
                          >
                            &bull;
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {experience.tags && (
                    <div className="flex flex-wrap gap-2">
                      {experience.tags.map((technology) => (
                        <Badge
                          className="rounded-full"
                          key={technology}
                          variant="secondary"
                        >
                          {technology}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            </SectionReveal>
          );
        })}
      </div>
    </div>
  );
}
