import SectionReveal from "./SectionReveal";
import TechMarquee from "./TechMarquee";

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-padding px-4 sm:px-6 lg:px-8"
      aria-label="Skills section"
    >
      <div className="max-w-5xl mx-auto">
        <SectionReveal>
          <span className="section-label">Capabilities</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-3 mb-10">
            Skills & tools
          </h2>
          <p className="max-w-2xl text-text-secondary text-base sm:text-lg leading-relaxed -mt-4 mb-10">
            The stack I reach for when I want to move quickly without giving up
            clarity, polish, or reliability.
          </p>
        </SectionReveal>

        <SectionReveal>
          <TechMarquee />
        </SectionReveal>
      </div>
    </section>
  );
}
