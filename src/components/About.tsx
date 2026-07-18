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
            What I build and why
          </h2>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 items-start">
          {/* Main text */}
          <SectionReveal delay={0.1} className="lg:col-span-3">
            <div className="space-y-5 text-text-secondary text-base sm:text-lg leading-relaxed">
              <p>
                I&apos;m an IT undergraduate at{" "}
                <span className="text-text-primary font-medium">
                  Loyola ICAM College of Engineering and Technology, Chennai
                </span>{" "}
                with an 8.00 CGPA, building full-stack products that pair clear
                UX with practical AI. I like working end to end, from data models
                and APIs to the final interaction layer where the product starts
                to feel alive.
              </p>
              <p>
                My current focus is the intersection of{" "}
                <span className="text-text-primary font-medium">
                  agentic AI systems and product engineering
                </span>
                . I&apos;ve shipped SupplySync to production on Vercel and am
                actively building ProcureIQ, a 6-agent procurement platform that
                handles RFQs, vendor intelligence, risk checks, and follow-up
                automation with Groq LLaMA 3.3 70B and MongoDB Atlas.
              </p>
              <p>
                Beyond coding, I use hackathons to pressure-test ideas and move
                quickly from concept to working product. That has led to a{" "}
                <span className="text-text-primary font-medium">
                  Special Mention Award at Hack-O-Hertz 2026
                </span>{" "}
                and a Top 15 finish at Ctrl + Alt + Hack. My goal is simple:
                make complex software feel calm, clear, and worth using.
              </p>
            </div>
          </SectionReveal>

          {/* Stats sidebar */}
          <SectionReveal delay={0.2} className="lg:col-span-2">
            <div className="card-surface p-6 space-y-6">
              {[
                { label: "Projects shipped", value: "4+", sublabel: "solo projects" },
                { label: "Hackathons entered", value: "3+", sublabel: "incl. award winner" },
                { label: "Current CGPA", value: "8.00", sublabel: "B.Tech IT, 2027" },
              ].map((stat) => (
                <div key={stat.label} className="flex items-start gap-4">
                  <div>
                    <p className="font-display text-3xl font-bold text-accent">
                      {stat.value}
                    </p>
                    <p className="text-text-primary text-sm font-medium mt-0.5">
                      {stat.label}
                    </p>
                    <p className="text-text-secondary text-xs font-mono mt-0.5">
                      {stat.sublabel}
                    </p>
                  </div>
                </div>
              ))}

              <hr className="border-border" />

              <div className="flex flex-wrap gap-2">
                {["LICET", "Chennai", "AI Builder", "Full-Stack", "Open to Work"].map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
