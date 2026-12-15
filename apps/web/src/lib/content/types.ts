/** `kind` decides how the card is drawn. */
export type Section = { h: string; kind?: "checklist" | "chips" | "text" | "alert" | "questions" | "risks"; p?: string[]; list?: string[] };
export type Source = { label: string; url: string };
export type Page = {
  slug: string;
  name: string;
  /** <title>: what a patient would type, kept under about 60 characters */
  title: string;
  description: string;
  h1: string;
  intro: string;
  facts?: { label: string; value: string }[];
  factIcons?: ("tag" | "clock" | "report" | "shield" | "home" | "alert" | "check" | "plane")[];
  /** Treatments: card grouping, the middle stop of the trip, and the indicative price range in USD. */
  group?: string;
  step?: string;
  price?: [number, number];
  /** Guides: a how-to shown as a line of steps. */
  steps?: { icon: "report" | "chat" | "plane" | "hospital" | "bed" | "home"; title: string; note: string }[];
  sections: Section[];
  faqs: { q: string; a: string }[];
  sources: Source[];
};
// Change this only when the content has really been re-checked: it is shown to readers and search engines.
export const UPDATED = "2026-12-13";
