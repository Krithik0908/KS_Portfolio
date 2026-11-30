export type CertificationCategory =
  | "Internships & Training"
  | "Infosys"
  | "Symposium"
  | "Hackathon"
  | "Google Cloud Generative AI"
  | "Others";

export interface Certification {
  id: string;
  name: string;
  category: CertificationCategory;
  image: string;
}

function createCertifications(
  category: CertificationCategory,
  folder: string,
  files: string[],
): Certification[] {
  return files.map((file, index) => ({
    id: `${category.toLowerCase().replace(/\s+/g, "-")}-${index + 1}`,
    name: `Certificate ${String(index + 1).padStart(2, "0")}`,
    category,
    image: `${folder}/${encodeURIComponent(file)}`,
  }));
}

export const certificationCategories: CertificationCategory[] = [
  "Internships & Training",
  "Infosys",
  "Symposium",
  "Hackathon",
  "Google Cloud Generative AI",
  "Others",
];

export const certifications: Certification[] = [
  ...createCertifications(
    "Internships & Training",
    "/assets/work experience",
    ["InPlant.jpeg", "SCT Intern.jpeg", "Smartbridge Intern.jpeg"],
  ),
  ...createCertifications("Infosys", "/assets/certificates/Infosys", [
    "9d6811eb-639d-4416-9b79-6d980160947d.jpg.jpeg",
    "IMG_20240901_165409.jpg.jpeg",
    "IMG_20250807_222237.jpg.jpeg",
    "IMG_20251007_122316.jpg.jpeg",
    "React.jpeg",
    "SAVE_20251210_181450.jpg.jpeg",
    "SAVE_20251210_181456.jpg.jpeg",
  ]),
  ...createCertifications("Symposium", "/assets/certificates/Symposium", [
    "IMG_20250313_194837.jpg.jpeg",
    "IMG_20250313_194900.jpg.jpeg",
    "SAVE_20260813_223531.jpg.jpeg",
    "SAVE_20260813_223534.jpg.jpeg",
  ]),
  ...createCertifications("Hackathon", "/assets/certificates/Hackathons", [
    "IMG_20250223_184531.jpg.jpeg",
    "IMG_20250326_193558.jpg.jpeg",
    "IMG_20260214_170238.jpg.jpeg",
    "IMG_20260223_183027.jpg.jpeg",
    "IMG_20260226_181124.jpg.jpeg",
    "IMG_20260908_183019.jpg.jpeg",
    "IMG_20260908_183101.jpg.jpeg",
    "SAVE_20260426_165514.jpg.jpeg",
    "a750df15-bebb-4ba2-9465-62114267557c.jpg.jpeg",
  ]),
  ...createCertifications("Google Cloud Generative AI", "/assets/certificates/Gen AI", [
    "SAVE_20251221_180014.jpg.jpeg",
    "SAVE_20251221_180043.jpg.jpeg",
    "SAVE_20251221_180048.jpg.jpeg",
    "SAVE_20251221_180053.jpg.jpeg",
    "SAVE_20251221_180059.jpg.jpeg",
    "SAVE_20260103_181550.jpg.jpeg",
    "SAVE_20260103_181557.jpg.jpeg",
    "SAVE_20260103_181604.jpg.jpeg",
    "SAVE_20260103_181611.jpg.jpeg",
    "SAVE_20260103_181617.jpg.jpeg",
    "SAVE_20260104_122655.jpg.jpeg",
    "SAVE_20260104_122701.jpg.jpeg",
    "SAVE_20260104_122705.jpg.jpeg",
    "SAVE_20260104_122709.jpg.jpeg",
    "SAVE_20260104_122713.jpg.jpeg",
    "SAVE_20260104_122719.jpg.jpeg",
    "SAVE_20260104_122723.jpg.jpeg",
    "SAVE_20260104_122730.jpg.jpeg",
    "SAVE_20260104_122733.jpg.jpeg",
    "SAVE_20260104_122737.jpg.jpeg",
    "SAVE_20260104_122740.jpg.jpeg",
    "SAVE_20260104_122743.jpg.jpeg",
    "SAVE_20260226_213454.jpg.jpeg",
  ]),
  ...createCertifications("Others", "/assets/certificates/More", [
    "IMG_20240305_190018.jpg.jpeg",
    "IMG_20240326_205323.jpg.jpeg",
    "IMG_20240916_193802.png",
    "IMG_20250323_182216.jpg.jpeg",
    "IMG_20251030_173417.jpg.jpeg",
    "IMG_20251111_223839.jpg.jpeg",
    "IMG_20251111_223910.jpg.jpeg",
    "IMG_20251127_230421.jpg.jpeg",
    "IMG_20260214_170126.jpg.jpeg",
    "IMG_20260324_202125.jpg.jpeg",
    "IMG_20260913_154108.jpg.jpeg",
    "MongoDB.jpeg",
    "SAVE_20251221_215404.jpg.jpeg",
    "SAVE_20260402_170944.jpg.jpeg",
    "Screenshot 2025-11-08 233758.png",
    "young_turks26_round_1_achievement_page-0001.jpg",
  ]),
];
