import type { ContentStatus, ContentCategory, ContentTypeTag } from "@/types/content";

export const CONTENT_STATUSES: ContentStatus[] = [
  "todo", "in_progress", "review", "approved", "done", "published",
];

export const CONTENT_STATUS_LABEL: Record<ContentStatus, string> = {
  todo: "To Do",
  in_progress: "In Progress",
  review: "Review",
  approved: "Approved",
  done: "Done",
  published: "Published",
};

export const CONTENT_CATEGORY_LABEL: Record<ContentCategory, string> = {
  shot_team: "Shot Team",
  product_team: "Product Team",
  marketing: "Marketing",
  branding: "Branding",
};

export const CONTENT_TYPE_LABEL: Record<ContentTypeTag, string> = {
  landing_page: "Landing Page",
  mobile_ui: "Mobile UI",
  web_app: "Web App",
  motion: "Interaction/Motion",
  branding: "Branding",
  social: "Social",
};

export const CONTENT_CATEGORIES = Object.keys(CONTENT_CATEGORY_LABEL) as ContentCategory[];
export const CONTENT_TYPES = Object.keys(CONTENT_TYPE_LABEL) as ContentTypeTag[];
