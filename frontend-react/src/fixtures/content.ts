import type { ContentItem } from "@/types/content";

const day = (offset: number) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
};

export const contentItems: ContentItem[] = [
  { id: "ci_1", title: "Shot: Brewhouse hero animation", assigneeId: "m_7", publishDate: day(2), status: "in_progress", category: "shot_team", contentType: "motion", channel: "Dribbble", brief: "Hero motion 5s, mood F&B hangat." },
  { id: "ci_2", title: "Landing page Velvet Studio", assigneeId: "m_3", publishDate: day(4), status: "review", category: "product_team", contentType: "landing_page", channel: "Behance", brief: "LP fashion, 1 fold + CTA.", revisionRounds: 1 },
  { id: "ci_3", title: "IG carousel — tips branding", assigneeId: "m_6", publishDate: day(1), status: "todo", category: "marketing", contentType: "social", channel: "Instagram", brief: "5 slide, edukatif." },
  { id: "ci_4", title: "Mobile UI Cobalt Fintech", assigneeId: "m_5", publishDate: day(6), status: "approved", category: "product_team", contentType: "mobile_ui", channel: "Dribbble" },
  { id: "ci_5", title: "Brand guideline Northpeak", assigneeId: "m_4", publishDate: day(-1), status: "published", category: "branding", contentType: "branding", channel: "Behance", publishedUrl: "https://behance.net/…" },
  { id: "ci_6", title: "Motion reel showcase Q2", assigneeId: "m_7", publishDate: day(8), status: "todo", category: "shot_team", contentType: "motion", channel: "LinkedIn" },
  { id: "ci_7", title: "Web app dashboard concept", assigneeId: "m_9", publishDate: day(3), status: "in_progress", category: "product_team", contentType: "web_app", channel: "Dribbble" },
];
