/** Knowledge / SOP library (PRD3 §15.9 / §12). */

export type SOPCategory =
  | "Sales"
  | "Delivery"
  | "HR"
  | "Finance"
  | "General";

export interface SOPDoc {
  id: string;
  title: string;
  category: SOPCategory;
  audience: string; // role audience, e.g. "Designer", "All"
  version: string;
  ownerId: string; // → WorkMember
  updatedAt: string;
  summary: string;
  content: string; // markdown-ish plain text
}
