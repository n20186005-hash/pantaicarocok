export interface TopicSection {
  kicker?: string;
  anchor?: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: string[];
  facts?: { label: string; value: string }[];
  link?: { label: string; href: string };
  callout?: { title: string; text: string };
}
export interface TopicFaq { q: string; a: string; }
export interface TopicContent {
  title: string;
  description: string;
  h1: string;
  lead: string;
  sections: TopicSection[];
  faqs: TopicFaq[];
  updated: string;
  visitHours?: string;
  about?: { stewardship: string; background: string; reference: string };
  related: string[];
}
export interface Topic {
  slug: string;
  group: "kunjungan" | "pulau" | "makan" | "rencana" | "sekitar";
  place?: { map: string; source: string; contact?: string; photo: string };
  linkTitle: { id: string; en: string };
  id: TopicContent;
  en: TopicContent;
}
