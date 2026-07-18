export type ProjectStatus = "live" | "in-progress" | "archived";

export interface Project {
  name: string;
  status: ProjectStatus;
  description: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  highlights?: string[];
  period?: string;
  type?: "solo" | "team";
}

export const projects: Project[] = [
  {
    name: "ProcureIQ",
    status: "live",
    period: "Nov 2025 – Jan 2026",
    type: "solo",
    description:
      "An end-to-end procurement automation platform powered by a pipeline of 6 specialized AI agents handling RFQ creation, vendor outreach, quote extraction, vendor intelligence, adversarial risk validation, and automated vendor follow-ups. Auto-generates and dispatches Purchase Order PDFs via Nodemailer email integration.",
    techStack: ["Next.js", "TypeScript", "Groq LLaMA 3.3 70B", "MongoDB Atlas", "Nodemailer", "Tailwind CSS"],
    highlights: [
      "6 specialized AI agents: RFQ creation, vendor outreach, quote extraction, vendor intelligence, risk validation, follow-ups",
      "Auto-generates and dispatches Purchase Order PDFs via Nodemailer",
      "Powered by Groq LLaMA 3.3 70B for sub-second AI inference",
      "MongoDB Atlas backend with full procurement workflow automation",
    ],
    githubUrl: "https://github.com/Krithik0908/ProcureIQ",
  },
  {
    name: "SupplySync",
    status: "live",
    period: "May – Jun 2025",
    type: "solo",
    description:
      "An AI web app that analyzes supplier emails, detects payment delays, and generates professional replies using the Groq API (Llama 3.3 70B). Features a live dashboard with risk scoring (0–100) and Gmail/Outlook sync; deployed on Vercel with MongoDB Atlas.",
    techStack: ["Next.js", "Groq AI", "Llama 3.3 70B", "MongoDB Atlas", "Vercel", "Tailwind CSS"],
    highlights: [
      "AI-powered email analysis detecting payment delays and generating professional replies",
      "Live risk scoring dashboard (0–100) with Gmail/Outlook sync",
      "Deployed on Vercel with MongoDB Atlas backend",
      "Built and shipped solo end-to-end",
    ],
    liveUrl: "https://supplysync.vercel.app",
    githubUrl: "https://github.com/Krithik0908",
  },
  {
    name: "CampusConnect",
    status: "archived",
    period: "2024",
    type: "solo",
    description:
      "A full MERN stack college networking and marketplace platform with JWT-based authentication, posts, likes, comments, real-time chat, event listings, and a student marketplace.",
    techStack: ["MongoDB", "Express", "React", "Node.js", "JWT", "REST APIs"],
    highlights: [
      "Full MERN stack with JWT authentication",
      "Real-time chat, posts, likes, comments",
      "Event listings and student marketplace",
    ],
    githubUrl: "https://github.com/Krithik0908",
  },
  {
    name: "CuroBot",
    status: "archived",
    period: "Feb 2025",
    type: "solo",
    description:
      "An AI-powered health assistant with chat-based guidance and an SOS alert system. Selected among the Top 15 teams at Ctrl + Alt + Hack (LICET).",
    techStack: ["Python", "Streamlit", "Google Gemini AI", "Telegram API"],
    highlights: [
      "Chat-based AI health guidance powered by Google Gemini AI",
      "SOS alert system via Telegram API",
      "Top 15 at Ctrl + Alt + Hack hackathon (LICET)",
    ],
    githubUrl: "https://github.com/Krithik0908",
  },
];
