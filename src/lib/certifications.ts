export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year?: string;
  tags?: string[];
}

export const certifications: Certification[] = [
  {
    id: "cert-gcp-intro",
    name: "Introduction to Generative AI",
    issuer: "Google Cloud",
    year: "2024",
    tags: ["Generative AI", "Google Cloud"],
  },
  {
    id: "cert-gcp-leader",
    name: "Generative AI Leader",
    issuer: "Google Cloud",
    year: "2024",
    tags: ["Generative AI", "Leadership"],
  },
  {
    id: "cert-gcp-dev",
    name: "Generative AI for Developers",
    issuer: "Google Cloud",
    year: "2024",
    tags: ["Generative AI", "Development"],
  },
  {
    id: "cert-ibm-ai",
    name: "Introduction to Generative AI",
    issuer: "IBM SkillsBuild",
    year: "2024",
    tags: ["Generative AI", "IBM"],
  },
  {
    id: "cert-comptia",
    name: "CompTIA Network+",
    issuer: "CompTIA",
    tags: ["Networking", "CompTIA"],
  },
  {
    id: "cert-mongodb",
    name: "MongoDB Campus Student Summit 2026",
    issuer: "MongoDB",
    year: "2026",
    tags: ["MongoDB", "Databases"],
  },
];
