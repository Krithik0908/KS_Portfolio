export interface Experience {
  id: string;
  type: "education" | "work" | "achievement";
  title: string;
  organisation: string;
  period: string;
  location?: string;
  description: string;
  certificateUrl?: string;
  highlights?: string[];
  tags?: string[];
}

export const experiences: Experience[] = [
  {
    id: "edu-licet",
    type: "education",
    title: "B.Tech, Information Technology",
    organisation: "Loyola ICAM College of Engineering and Technology",
    period: "2023 – 2027",
    location: "Chennai, India",
    description:
      "Pursuing a B.Tech in Information Technology with a CGPA of 8.02. Focused on full-stack development, AI/ML, and building production-grade software independently.",
    highlights: [
      "CGPA: 8.00",
      "Active participant in hackathons and coding competitions",
      "Shipped multiple AI-powered products during the course",
    ],
    tags: ["IT", "Full-Stack", "AI/ML"],
  },
  {
    id: "training-android-sivacerulean",
    type: "work",
    title: "In-Plant Training — Android App Development",
    organisation: "Siva Cerulean Technologies",
    period: "23 – 27 Dec 2024",
    location: "Chennai, India",
    description:
      "Completed introductory in-plant training in Android mobile application development, learning the fundamentals of building apps with Android Studio.",
    certificateUrl: "/assets/work%20experience/InPlant.jpeg",
    tags: ["Android Studio", "Mobile Development", "In-Plant Training"],
  },
  {
    id: "achieve-ctrl-alt-hack",
    type: "achievement",
    title: "Top 15 — Ctrl + Alt + Hack (LICET)",
    organisation: "LICET Hackathon",
    period: "Feb 2025",
    description:
      "Built CuroBot, an AI-powered health assistant with chat-based guidance and an SOS alert system using Python, Streamlit, and Google Gemini AI. Selected among the Top 15 teams.",
    highlights: [
      "CuroBot: AI health assistant with Gemini AI + Telegram SOS alerts",
      "Top 15 out of all participating teams",
    ],
    tags: ["Hackathon", "Top 15", "Gemini AI", "Python"],
  },
  {
    id: "work-sivacerulean",
    type: "work",
    title: "Web Development Intern (PHP)",
    organisation: "SivaCerulean Technologies",
    period: "26 May – 27 June 2025",
    location: "Chennai, India",
    description:
      "Built a PHP and MySQL discussion forum with user authentication and CRUD operations. Implemented backend logic and a responsive UI using PHP, Bootstrap, and JavaScript.",
    certificateUrl: "/assets/work%20experience/SCT%20Intern.jpeg",
    highlights: [
      "PHP & MySQL discussion forum with full CRUD and user authentication",
      "Responsive UI with Bootstrap and vanilla JavaScript",
    ],
    tags: ["PHP", "MySQL", "Bootstrap", "Web Dev"],
  },
  {
    id: "work-google-ai",
    type: "work",
    title: "Virtual Internship — Generative AI",
    organisation: "Google Cloud (TheSmartBridge & SmartInternz)",
    period: "05 Nov 2025 – 15 Jan 2026",
    description:
      "Completed industry-recognized learning paths on Generative AI using Google Cloud and IBM SkillsBuild. Earned three certifications covering foundations, leadership, and developer-focused AI tooling.",
    certificateUrl: "/assets/work%20experience/Smartbridge%20Intern.jpeg",
    highlights: [
      "Introduction to Generative AI — Google Cloud",
      "Generative AI Leader — Google Cloud",
      "Generative AI for Developers — Google Cloud",
    ],
    tags: ["Generative AI", "Google Cloud", "Certification"],
  },
  {
    id: "achieve-zoho-cliqtrix",
    type: "achievement",
    title: "Zoho Cliqtrix '26 — Zoho Cliq Hackathon",
    organisation: "Zoho",
    period: "Nov – Dec 2025",
    description:
      "Built Mood Insight Bot — a wellness chatbot on Zoho Cliq using Deluge scripting — with mood check-ins, team-wide analytics, and gamified achievement badges. Participated solo.",
    highlights: [
      "Mood Insight Bot: wellness check-ins + team analytics on Zoho Cliq",
      "Built entirely in Deluge scripting",
      "Gamified achievement badges system",
      "Solo participant",
    ],
    tags: ["Hackathon", "Zoho Cliq", "Deluge", "Wellness"],
  },
  {
    id: "achieve-hack-o-hertz",
    type: "achievement",
    title: "Special Mention Award — Hack-O-Hertz 2026",
    organisation: "36-Hour National Level Hackathon",
    period: "Feb 2026",
    description:
      "Built CampusMate, an AI-powered college admission predictor and counseling portal. Won the Special Mention Award with a ₹1,000 cash prize.",
    highlights: [
      "CampusMate: AI college admission predictor & counseling portal",
      "Special Mention Award + ₹1,000 cash prize",
      "36-hour national level hackathon",
    ],
    tags: ["Hackathon", "AI", "Award", "₹1,000"],
  },
];
