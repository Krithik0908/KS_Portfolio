import SectionReveal from "./SectionReveal";

export default function About() {
  return (
    <section
      id="about"
      className="section-padding px-4 sm:px-6 lg:px-8"
      aria-label="About section"
    >
      <div className="max-w-5xl mx-auto">
        <SectionReveal>
          <span className="section-label">About</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-3 mb-10">
            Hi, I&apos;m Krithik.
          </h2>
        </SectionReveal>

        <SectionReveal delay={0.1} className="max-w-none">
          <div className="space-y-5 text-text-secondary text-base sm:text-lg leading-relaxed">
            <p>
              I&apos;m an IT student, full-stack developer, and AI enthusiast
              passionate about turning ideas into intelligent, real-world
              products.
            </p>
            <p>
              I&apos;m curious by nature and enjoy exploring new technologies,
              solving challenging problems, and continuously pushing myself
              beyond what I already know. My interests lie in full-stack
              development, Artificial Intelligence, and emerging technologies.
            </p>
            <p>
              Beyond academics, I actively participate in hackathons,
              symposiums, and technical events, where I enjoy collaborating with
              others, exchanging ideas, and learning through real-world
              challenges.
            </p>
            <p className="font-semibold text-text-primary">
              I don&apos;t just write code; I build solutions that matter.
            </p>
          </div>
          <a
            href="/assets/Resume/Krithik_S_Resume.pdf"
            download="Krithik_Saravanan_Resume.pdf"
            className="btn-ghost mt-6 inline-flex items-center gap-2 text-sm"
          >
            Download my resume <span aria-hidden="true">&#8599;</span>
          </a>
        </SectionReveal>
      </div>
    </section>
  );
}
