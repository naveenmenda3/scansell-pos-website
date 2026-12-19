/**
 * Content model for every SEO page on the site. Pages are generated from
 * these objects, so copy can be edited without touching components.
 *
 * Writing rules (keep the site honest and Google-friendly):
 * - Describe only features the Android app has today (see features.ts).
 * - No invented ratings, download counts, testimonials or customer names.
 * - No competitor brand names.
 * - `title` is the <title> without the " | ScanSell POS" suffix: keep it
 *   at 45 characters or fewer so the full title stays under 60.
 * - `description` is the meta description: 140 to 155 characters.
 */

export type FaqItem = {
  /** Optional anchor id, e.g. for /faq#offer. */
  id?: string;
  q: string;
  a: string;
};

export type TextSection = {
  /** Rendered as an <h2>. Put the page's keyword variants here naturally. */
  heading: string;
  /** One string per paragraph. */
  body: string[];
  /** Optional bullet list shown after the paragraphs. */
  bullets?: string[];
};

export type Highlight = {
  title: string;
  text: string;
};

export type Step = {
  title: string;
  text: string;
};

/** A keyword landing page: /[slug] (solutions) or /industries/[slug]. */
export type LandingPage = {
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  /** Short label above the H1, e.g. "Inventory app". */
  eyebrow: string;
  /** The single H1 of the page. Contains the primary keyword. */
  h1: string;
  /** One or two sentences under the H1. */
  intro: string;
  /** 3 to 6 feature cards. */
  highlights: Highlight[];
  /** 2 to 4 sections of real, specific copy (the bulk of the page). */
  sections: TextSection[];
  /** 3 to 5 steps for a "How to get started" block. */
  steps: Step[];
  /** 4 to 6 questions specific to this page's topic. */
  faqs: FaqItem[];
  /** Slugs of related pages, as full paths, e.g. "/inventory-management-app". */
  related: string[];
};

export type GuideBlock =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "tip"; title: string; text: string };

/** A long-form article: /guides/[slug]. */
export type Guide = {
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  h1: string;
  /** Shown on the guides index card and as the article lead. */
  excerpt: string;
  /** ISO date, e.g. "2026-11-11". */
  datePublished: string;
  dateModified: string;
  readingMinutes: number;
  body: GuideBlock[];
  faqs: FaqItem[];
  /** Full paths of related pages. */
  related: string[];
};
