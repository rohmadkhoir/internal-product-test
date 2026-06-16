/** Freelancer / vendor directory (PRD3 §9 / §25 / §36). */
export interface Freelancer {
  id: string;
  name: string;
  skills: string[];
  rateUSD: number; // hourly rate
  ndaSigned: boolean;
  projectsDone: number;
  available: boolean;
}
