import type { Certification } from "@/lib/certifications";
import SectionReveal from "./SectionReveal";

interface CertificationsProps {
  certifications: Certification[];
}

const issuerColors: Record<string, string> = {
  "Google Cloud": "text-blue-400 bg-blue-400/10 border-blue-400/25",
  "IBM SkillsBuild": "text-cyan-400 bg-cyan-400/10 border-cyan-400/25",
  "CompTIA": "text-red-400 bg-red-400/10 border-red-400/25",
  "MongoDB": "text-green-400 bg-green-400/10 border-green-400/25",
};

export default function Certifications({ certifications }: CertificationsProps) {
  return (
    <section
      id="certifications"
      className="section-padding px-4 sm:px-6 lg:px-8"
      aria-label="Certifications section"
    >
      <div className="max-w-5xl mx-auto">
        <SectionReveal>
          <span className="section-label">Credentials</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-3 mb-10">
            Certifications
          </h2>
          <p className="max-w-2xl text-text-secondary text-base sm:text-lg leading-relaxed -mt-4 mb-10">
            Proof of the technical foundations behind the projects, from cloud AI
            and developer tooling to networking and database systems.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert, index) => {
            const colorClass =
              issuerColors[cert.issuer] ??
              "text-text-secondary bg-surface border-border";

            return (
              <SectionReveal key={cert.id} delay={index * 0.07}>
                <div className="card-surface p-5 h-full flex flex-col gap-3 hover:border-[var(--color-border-hover)] transition-colors duration-300 group">
                  {/* Issuer badge */}
                  <span
                    className={`self-start font-mono text-xs font-medium px-2.5 py-0.5 rounded-full border ${colorClass}`}
                  >
                    {cert.issuer}
                  </span>

                  {/* Cert name */}
                  <p className="font-display text-sm font-semibold text-text-primary leading-snug group-hover:text-accent transition-colors duration-200">
                    {cert.name}
                  </p>

                  {/* Year + tags */}
                  <div className="mt-auto flex flex-wrap items-center gap-2">
                    {cert.year && (
                      <span className="font-mono text-xs text-text-secondary">
                        {cert.year}
                      </span>
                    )}
                    {cert.tags?.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
