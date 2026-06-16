/** Recruitment ATS (PRD3 §9.3 / §17 / §25 / §36). */

export type CandidateStage =
  | "applied"
  | "screened"
  | "challenge"
  | "interview" // culture → technical
  | "offer"
  | "hired"
  | "rejected";

export interface Candidate {
  id: string;
  name: string;
  position: string; // role applied for
  stage: CandidateStage;
  source: string; // channel
  challengeScore?: number; // 0–100
  notes?: string;
  ownerId: string; // → WorkMember (HR)
  appliedAt: string;
}
