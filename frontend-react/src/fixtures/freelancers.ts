import type { Freelancer } from "@/types/freelancers";

export const freelancers: Freelancer[] = [
  { id: "fl_1", name: "Galang Pradipta", skills: ["3D", "Blender", "Motion"], rateUSD: 35, ndaSigned: true, projectsDone: 6, available: true },
  { id: "fl_2", name: "Sari Indah", skills: ["Illustration", "Branding"], rateUSD: 28, ndaSigned: true, projectsDone: 4, available: false },
  { id: "fl_3", name: "Yudha Kurnia", skills: ["Frontend", "React", "Webflow"], rateUSD: 40, ndaSigned: false, projectsDone: 2, available: true },
  { id: "fl_4", name: "Mega Lestari", skills: ["Copywriting", "UX Writing"], rateUSD: 22, ndaSigned: true, projectsDone: 9, available: true },
  { id: "fl_5", name: "Rizky Aditya", skills: ["Motion", "After Effects"], rateUSD: 32, ndaSigned: false, projectsDone: 3, available: false },
];
