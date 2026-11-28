"use client";

import Image from "next/image";
import { certificationCategories } from "@/lib/certifications";
import type {
  Certification,
  CertificationCategory,
} from "@/lib/certifications";
import SectionReveal from "./SectionReveal";

interface CertificationsProps {
  certifications: Certification[];
}

interface CategoryAccordionProps {
  category: CertificationCategory;
  certifications: Certification[];
}

function CategoryAccordion({
  category,
  certifications,
}: CategoryAccordionProps) {
  return (
    <details className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0c111b] open:border-accent/40">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 transition-colors hover:bg-white/[0.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent sm:px-7">
        <span className="flex items-center gap-3">
          <span className="font-display text-xl font-semibold text-text-primary sm:text-2xl">
            {category}
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-text-secondary">
            {certifications.length}
          </span>
        </span>
        <span
          aria-hidden="true"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 text-text-secondary transition-transform duration-300 group-open:rotate-180 group-open:border-accent/40 group-open:text-accent"
        >
          &#8595;
        </span>
      </summary>

      <div className="border-t border-white/10 p-4 sm:p-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((certification, index) => (
            <article
              key={certification.id}
              className="group/card overflow-hidden rounded-xl border border-white/10 bg-[#101827] transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_24px_70px_rgba(0,0,0,0.35)]"
            >
              <a
                href={certification.image}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${category} certificate ${index + 1}`}
                className="relative block h-52 bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
              >
                <Image
                  src={certification.image}
                  alt={`${category} certificate ${index + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-contain p-3 transition-transform duration-300 group-hover/card:scale-[1.02]"
                />
                <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-black/65 text-white transition-colors group-hover/card:bg-accent">
                  <span aria-hidden="true">&#8599;</span>
                </span>
              </a>
              <p className="px-4 py-3 font-mono text-xs text-text-secondary">
                {category} certificate {String(index + 1).padStart(2, "0")}
              </p>
            </article>
          ))}
        </div>
      </div>
    </details>
  );
}

export default function Certifications({
  certifications,
}: CertificationsProps) {
  return (
    <section
      id="certifications"
      className="section-padding px-4 sm:px-6 lg:px-8"
      aria-label="Certifications section"
    >
      <div className="mx-auto max-w-5xl">
        <SectionReveal>
          <span className="section-label">Credentials</span>
          <h2 className="mt-3 mb-10 font-display text-3xl font-bold sm:text-4xl md:text-5xl">
            Certifications
          </h2>
          <p className="-mt-4 mb-10 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            I keep learning beyond the code — building my skills in AI,
            development, and the ideas I explore at hackathons and symposiums.
          </p>
        </SectionReveal>

        <div className="space-y-4">
          {certificationCategories.map((category) => (
            <CategoryAccordion
              key={category}
              category={category}
              certifications={certifications.filter(
                (certification) => certification.category === category,
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
