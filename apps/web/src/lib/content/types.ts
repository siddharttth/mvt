export type Section = { h: string; p?: string[]; list?: string[] };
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
  sections: Section[];
  faqs: { q: string; a: string }[];
  sources: Source[];
};
// Change this only when the content has really been re-checked: it is shown to readers and search engines.
export const UPDATED = "2026-12-13";
