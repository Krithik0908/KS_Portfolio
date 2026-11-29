import SectionReveal from "./SectionReveal";
import { TextRevealByWord } from "@/components/ui/text-reveal";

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

        <TextRevealByWord
          text="I’m an IT student, full-stack developer, and AI enthusiast passionate about turning ideas into intelligent, real-world products. I’m curious by nature and enjoy exploring new technologies, solving challenging problems, and continuously pushing myself beyond what I already know. My interests lie in full-stack development, Artificial Intelligence, and emerging technologies. Beyond academics, I actively participate in hackathons, symposiums, and technical events, where I enjoy collaborating with others, exchanging ideas, and learning through real-world challenges. I don’t just write code; I build solutions that matter."
        >
          <a
            href="/assets/Resume/Krithik_S_Resume.pdf"
            download="Krithik_Saravanan_Resume.pdf"
            className="btn-ghost ml-2 inline-flex items-center gap-2 text-sm"
          >
            Download my resume <span aria-hidden="true">&#8599;</span>
          </a>
        </TextRevealByWord>
      </div>
    </section>
  );
}
