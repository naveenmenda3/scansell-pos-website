import { countries } from "./countries";
import { guidesA } from "./guides-a";
import { guidesB } from "./guides-b";
import { industries as industriesA } from "./industries";
import { industriesB } from "./industries-b";
import { solutionsA } from "./solutions-a";
import { solutionsB } from "./solutions-b";
import { solutionsC } from "./solutions-c";
import type { Guide, LandingPage } from "./types";

export const solutions: LandingPage[] = [...solutionsC, ...solutionsA, ...solutionsB];
export const industries: LandingPage[] = [...industriesA, ...industriesB];
export { countries };
export const guides: Guide[] = [...guidesA, ...guidesB];

/** Content last reviewed; used for sitemap lastModified of non-article pages. */
export const SITE_UPDATED = "2026-12-18";

export const solutionPath = (slug: string) => `/${slug}`;
export const industryPath = (slug: string) => `/industries/${slug}`;
export const countryPath = (slug: string) => `/countries/${slug}`;
export const guidePath = (slug: string) => `/guides/${slug}`;

export const getSolution = (slug: string) => solutions.find((p) => p.slug === slug);
export const getIndustry = (slug: string) => industries.find((p) => p.slug === slug);
export const getCountry = (slug: string) => countries.find((p) => p.slug === slug);
export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);

/** Short labels for navigation, footer and related-link cards. */
export const navLabels: Record<string, string> = {
  "/": "Home",
  "/features": "Features",
  "/faq": "FAQ",
  "/download": "Download",
  "/guides": "Guides",
  "/industries": "Shop types",
  "/countries": "Countries",
  "/free-pos-app": "Free POS app",
  "/free-pos-system": "Free POS system",
  "/free-pos-software": "Free POS software",
  "/free-pos-for-small-business": "Free POS for small business",
  "/free-barcode-scanner-app": "Free barcode scanner app",
  "/mobile-pos-app": "Mobile POS app",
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
  "/industries/florist-pos": "Florists",
  "/industries/pet-store-pos": "Pet stores",
  "/industries/hardware-store-pos": "Hardware stores",
  "/industries/convenience-store-pos": "Convenience stores",
  "/industries/thrift-store-pos": "Thrift & vintage shops",
  "/industries/farmers-market-pos": "Farmers markets",
  "/industries/bookstore-pos": "Bookstores & stationery",
  "/industries/phone-accessories-shop-pos": "Phone accessory shops",
  "/industries/clothing-store-pos": "Clothing stores",
  "/industries/toy-store-pos": "Toy stores",
  "/countries/usa": "United States",
  "/countries/canada": "Canada",
  "/countries/united-kingdom": "United Kingdom",
  "/countries/australia": "Australia",
  "/countries/new-zealand": "New Zealand",
  "/countries/ireland": "Ireland",
  "/countries/india": "India",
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
    ...countries.map((p) => ({ path: countryPath(p.slug), description: p.description })),
    ...guides.map((g) => ({ path: guidePath(g.slug), description: g.excerpt })),
  ];
  return all.find((x) => x.path === path)?.description;
}

/** Which app screen illustrates each landing page (file name in /public/screens). */
const pageImages: Record<string, string> = {
  "pos-system-for-small-business": "home",
  "inventory-management-app": "products",
  "barcode-scanner-pos": "scan",
  "billing-app": "checkout-cash",
  "cash-register-app": "paid",
  "epos-till-system": "home",
  "offline-pos": "more",
  "receipt-printer-app": "receipt",
  "pos-app-for-android": "home",
  "barcode-label-maker": "scan",
  "free-pos-app": "home",
  "free-pos-system": "checkout-cash",
  "free-pos-software": "reports",
  "free-pos-for-small-business": "home",
  "free-barcode-scanner-app": "scan",
  "mobile-pos-app": "checkout-cash",
  "food-truck-pos": "checkout-cash",
  "retail-store-pos": "scan",
  "cafe-pos": "checkout-cash",
  "market-stall-pos": "home",
  "grocery-store-pos": "scan",
  "kirana-store-billing": "customers",
  "bakery-pos": "products",
  "boutique-pos": "customers",
  "florist-pos": "products",
  "pet-store-pos": "low-stock",
  "hardware-store-pos": "inventory",
  "convenience-store-pos": "scan",
  "thrift-store-pos": "checkout-cash",
  "farmers-market-pos": "paid",
  "bookstore-pos": "scan",
  "phone-accessories-shop-pos": "low-stock",
  "clothing-store-pos": "products",
  "toy-store-pos": "reports",
  usa: "paid",
  canada: "reports",
  "united-kingdom": "receipt",
  australia: "checkout-cash",
  "new-zealand": "home",
  ireland: "sales",
  india: "debts",
};

export function screenFor(slug: string): string {
  return `/screens/${pageImages[slug] ?? "home"}.webp`;
}

/** Back-compat name used by page routes. */
export const phoneImageFor = screenFor;
