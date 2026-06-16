import type { Candidate } from "@/types/recruitment";
import { wibDateOffset } from "@/lib/checkin";

export const candidates: Candidate[] = [
  { id: "cd_1", name: "Aulia Rahman", position: "UI/UX Designer", stage: "interview", source: "LinkedIn", challengeScore: 86, notes: "Portfolio kuat di healthtech.", ownerId: "m_18", appliedAt: wibDateOffset(-14) },
  { id: "cd_2", name: "Bima Saputra", position: "Frontend Developer", stage: "challenge", source: "Referral", challengeScore: 72, ownerId: "m_18", appliedAt: wibDateOffset(-10) },
  { id: "cd_3", name: "Clara Wijaya", position: "UI/UX Designer", stage: "screened", source: "Dribbble", ownerId: "m_18", appliedAt: wibDateOffset(-6) },
  { id: "cd_4", name: "Dewa Pratama", position: "Motion Designer", stage: "applied", source: "Instagram", ownerId: "m_18", appliedAt: wibDateOffset(-2) },
  { id: "cd_5", name: "Erika Putri", position: "Frontend Developer", stage: "offer", source: "LinkedIn", challengeScore: 91, notes: "Negosiasi gaji berjalan.", ownerId: "m_18", appliedAt: wibDateOffset(-20) },
  { id: "cd_6", name: "Fadel Nugraha", position: "UI/UX Designer", stage: "hired", source: "Referral", challengeScore: 88, ownerId: "m_18", appliedAt: wibDateOffset(-30) },
  { id: "cd_7", name: "Gita Maharani", position: "Motion Designer", stage: "rejected", source: "Dribbble", challengeScore: 54, notes: "Skill motion belum sesuai.", ownerId: "m_18", appliedAt: wibDateOffset(-18) },
  { id: "cd_8", name: "Hadi Santoso", position: "Frontend Developer", stage: "applied", source: "Web", ownerId: "m_18", appliedAt: wibDateOffset(-1) },
];
