import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/config/site";
import type { FaqItem } from "@/content/types";

type PageMetaInput = {
  /** Title without the brand suffix (the layout template adds it). */
  title: string;
  description: string;
  /** Path beginning with "/", used for the canonical URL. */
  path: string;
  keywords?: readonly string[];
  /** Use for the home page so the template suffix is not added. */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
};

/**
 * Share image for every page. A page's `openGraph` object replaces the
 * parent's (no deep merge), so the image must be set here explicitly.
 */
const shareImage = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "ScanSell POS: free point of sale app for Android. Scan, sell, track stock and see your reports. Works offline.",
};

/** Per-page metadata with a canonical URL and matching Open Graph tags. */
export function pageMetadata(input: PageMetaInput): Metadata {
  const url = absoluteUrl(input.path);
  const fullTitle = input.absoluteTitle ? input.title : `${input.title} | ${siteConfig.name}`;
  return {
    title: input.absoluteTitle ? { absolute: input.title } : input.title,
    description: input.description,
    keywords: input.keywords ? [...input.keywords] : undefined,
    alternates: { canonical: url },
    openGraph: {
      type: input.type ?? "website",
      url,
      title: fullTitle,
      description: input.description,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      images: [shareImage],
      ...(input.type === "article"
        ? { publishedTime: input.publishedTime, modifiedTime: input.modifiedTime }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: input.description,
      images: [shareImage],
    },
  };
}

/* ---------- JSON-LD (schema.org) ---------- */

const ORG_ID = `${siteConfig.url}/#organization`;
const SITE_ID = `${siteConfig.url}/#website`;
const APP_ID = `${siteConfig.url}/#app`;

export function organizationLd() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/brand/icon-512.png"),
      width: 512,
      height: 512,
    },
    sameAs: [siteConfig.playStoreUrl],
    ...(siteConfig.supportEmail
      ? { contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: siteConfig.supportEmail } }
      : {}),
  };
}

export function websiteLd() {
  return {
    "@type": "WebSite",
    "@id": SITE_ID,
    url: siteConfig.url,
    name: siteConfig.name,
    alternateName: ["ScanSell", "ScanSell POS app"],
    description: siteConfig.defaultDescription,
    publisher: { "@id": ORG_ID },
    inLanguage: "en",
  };
}

/**
 * The app itself. No aggregateRating on purpose: add one only from real
 * Google Play ratings (fake ratings break Google's structured-data policy).
 */
export function softwareApplicationLd(featureList: string[]) {
  return {
    "@type": ["SoftwareApplication", "MobileApplication"],
    "@id": APP_ID,
    name: siteConfig.name,
    alternateName: siteConfig.appName,
    description: siteConfig.defaultDescription,
    url: siteConfig.url,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Point of sale",
    operatingSystem: "Android",
    downloadUrl: siteConfig.playStoreUrl,
    installUrl: siteConfig.playStoreUrl,
    isAccessibleForFree: true,
    inLanguage: ["en", "de", "fr", "hi", "te", "kn", "ta"],
    image: absoluteUrl("/brand/icon-512.png"),
    screenshot: [
      "dashboard",
      "checkout",
      "scanning",
      "inventory",
      "reports",
      "customers",
    ].map((s) => absoluteUrl(`/screenshots/${s}.webp`)),
    featureList,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: siteConfig.playStoreUrl,
    },
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqLd(faqs: FaqItem[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function webPageLd(input: { path: string; title: string; description: string }) {
  return {
    "@type": "WebPage",
    "@id": `${absoluteUrl(input.path)}#webpage`,
    url: absoluteUrl(input.path),
    name: input.title,
    description: input.description,
    isPartOf: { "@id": SITE_ID },
    about: { "@id": APP_ID },
    inLanguage: "en",
  };
}

export function articleLd(input: {
  path: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
}) {
  return {
    "@type": "Article",
    "@id": `${absoluteUrl(input.path)}#article`,
    headline: input.headline,
    description: input.description,
    datePublished: input.datePublished,
    dateModified: input.dateModified,
    mainEntityOfPage: absoluteUrl(input.path),
    image: absoluteUrl("/opengraph-image.png"),
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    about: { "@id": APP_ID },
    inLanguage: "en",
  };
}

/** Wraps nodes in one @graph so entities can reference each other by @id. */
export function ldGraph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
