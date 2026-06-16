/** Content Scheduling (production calendar) — PRD addendum II §D. */

export type ContentStatus =
  | "todo"
  | "in_progress"
  | "review"
  | "approved"
  | "done"
  | "published";

export type ContentCategory = "shot_team" | "product_team" | "marketing" | "branding";
export type ContentTypeTag = "landing_page" | "mobile_ui" | "web_app" | "motion" | "branding" | "social";

export interface ContentItem {
  id: string;
  title: string;
  assigneeId: string; // → WorkMember
  publishDate: string; // YYYY-MM-DD
  status: ContentStatus;
  category: ContentCategory;
  contentType: ContentTypeTag;
  channel?: string; // publishing channel (IG / Dribbble / LinkedIn…)
  brief?: string;
  references?: string; // URLs
  projectId?: string; // → WorkProject
  revisionRounds?: number;
  publishedUrl?: string;
}
