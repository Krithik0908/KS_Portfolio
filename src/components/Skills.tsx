import SectionReveal from "./SectionReveal";

interface SkillGroup {
  category: string;
  icon: string;
  skills: string[];
}

const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    icon: "◈",
    skills: ["Java", "Python", "C", "C++", "JavaScript", "TypeScript"],
  },
  {
    category: "Frameworks & Stack",
    icon: "◆",
    skills: [
      "Next.js",
      "React",
      "Vite",
      "Node.js",
      "Express",
      "FastAPI",
      "MERN Stack",
      "REST APIs",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
    ],
  },
  {
    category: "Tools & Platforms",
    icon: "◇",
    skills: ["MongoDB", "MySQL", "Git", "GitHub", "Vercel", "Generative AI (Groq, Gemini)"],
  },
  {
    category: "Soft Skills",
    icon: "◉",
    skills: ["Team Collaboration", "Problem Solving"],
  },
];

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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {skillGroups.map((group, groupIndex) => (
            <SectionReveal key={group.category} delay={groupIndex * 0.1}>
              <div className="card-surface p-6 h-full hover:border-[var(--color-border-hover)] transition-colors duration-300">
                {/* Category header */}
                <div className="flex items-center gap-3 mb-5">
                  <span
                    className="text-accent text-lg font-mono select-none"
                    aria-hidden="true"
                  >
                    {group.icon}
                  </span>
                  <h3 className="font-display text-sm font-semibold text-text-primary tracking-wide uppercase">
                    {group.category}
                  </h3>
                </div>

                {/* Skill pills */}
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span key={skill} className="tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
