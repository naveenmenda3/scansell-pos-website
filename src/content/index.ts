import { guidesA } from "./guides-a";
import { guidesB } from "./guides-b";
import { industries } from "./industries";
import { solutionsA } from "./solutions-a";
import { solutionsB } from "./solutions-b";
import type { Guide, LandingPage } from "./types";

export const solutions: LandingPage[] = [...solutionsA, ...solutionsB];
export { industries };
export const guides: Guide[] = [...guidesA, ...guidesB];

/** Content last reviewed; used for sitemap lastModified of non-article pages. */
export const SITE_UPDATED = "2026-11-11";

export const solutionPath = (slug: string) => `/${slug}`;
export const industryPath = (slug: string) => `/industries/${slug}`;
export const guidePath = (slug: string) => `/guides/${slug}`;

export const getSolution = (slug: string) => solutions.find((p) => p.slug === slug);
export const getIndustry = (slug: string) => industries.find((p) => p.slug === slug);
export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);

/** Short labels for navigation, footer and related-link cards. */
export const navLabels: Record<string, string> = {
  "/": "Home",
  "/features": "Features",
  "/faq": "FAQ",
  "/download": "Download",
  "/guides": "Guides",
  "/industries": "Industries",
  "/pos-system-for-small-business": "POS system for small business",
  "/inventory-management-app": "Inventory management app",
  "/barcode-scanner-pos": "Barcode scanner POS",
  "/billing-app": "GST billing app",
  "/cash-register-app": "Cash register app",
  "/epos-till-system": "EPOS till system",
  "/offline-pos": "Offline POS",
  "/receipt-printer-app": "Receipt printer app",
  "/pos-app-for-android": "POS app for Android",
  "/barcode-label-maker": "Barcode label maker",
  "/industries/food-truck-pos": "Food trucks",
  "/industries/retail-store-pos": "Retail stores",
  "/industries/cafe-pos": "Cafés & coffee shops",
  "/industries/market-stall-pos": "Market stalls & pop-ups",
  "/industries/grocery-store-pos": "Grocery & convenience",
  "/industries/kirana-store-billing": "Kirana stores",
  "/industries/bakery-pos": "Bakeries",
  "/industries/boutique-pos": "Boutiques & gift shops",
};

/** Label for any internal path, falling back to the page's own title. */
export function labelFor(path: string): string {
  if (navLabels[path]) return navLabels[path];
  const guide = guides.find((g) => guidePath(g.slug) === path);
  if (guide) return guide.title;
  return path.replace(/^\//, "").replace(/[-/]/g, " ");
}

export function descriptionFor(path: string): string | undefined {
  const all: { path: string; description: string }[] = [
    ...solutions.map((p) => ({ path: solutionPath(p.slug), description: p.description })),
    ...industries.map((p) => ({ path: industryPath(p.slug), description: p.description })),
    ...guides.map((g) => ({ path: guidePath(g.slug), description: g.excerpt })),
  ];
  return all.find((x) => x.path === path)?.description;
}

/** Which app screenshot illustrates each landing page. */
const pageImages: Record<string, string> = {
  "pos-system-for-small-business": "dashboard",
  "inventory-management-app": "inventory",
  "barcode-scanner-pos": "scanning",
  "billing-app": "checkout",
  "cash-register-app": "checkout",
  "epos-till-system": "dashboard",
  "offline-pos": "offline-backup",
  "receipt-printer-app": "sales-history",
  "pos-app-for-android": "dashboard",
  "barcode-label-maker": "inventory",
  "food-truck-pos": "checkout",
  "retail-store-pos": "scanning",
  "cafe-pos": "checkout",
  "market-stall-pos": "dashboard",
  "grocery-store-pos": "scanning",
  "kirana-store-billing": "customers",
  "bakery-pos": "inventory",
  "boutique-pos": "customers",
};

export function phoneImageFor(slug: string): string {
  return `/screenshots/phone-${pageImages[slug] ?? "dashboard"}.webp`;
}
