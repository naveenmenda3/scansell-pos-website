import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";
import { SITE_UPDATED, countries, countryPath, guidePath, guides, industries, industryPath, solutionPath, solutions } from "@/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const core: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: SITE_UPDATED,
      changeFrequency: "weekly",
      priority: 1,
      images: ["home", "scan", "checkout-cash", "products", "reports"].map((s) => absoluteUrl(`/screens/${s}.webp`)),
    },
    { url: absoluteUrl("/features"), lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/download"), lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/faq"), lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/industries"), lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/countries"), lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/guides"), lastModified: SITE_UPDATED, changeFrequency: "weekly", priority: 0.7 },
  ];

  return [
    ...core,
    ...solutions.map((p) => ({
      url: absoluteUrl(solutionPath(p.slug)),
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...industries.map((p) => ({
      url: absoluteUrl(industryPath(p.slug)),
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...countries.map((p) => ({
      url: absoluteUrl(countryPath(p.slug)),
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...guides.map((g) => ({
      url: absoluteUrl(guidePath(g.slug)),
      lastModified: g.dateModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
