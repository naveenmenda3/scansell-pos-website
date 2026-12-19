import type { MetadataRoute } from "next";
import { PLAY_PACKAGE, siteConfig } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.defaultDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: siteConfig.themeColor,
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    // Lets Android suggest the Play app to visitors of the site.
    related_applications: [{ platform: "play", url: siteConfig.playStoreUrl, id: PLAY_PACKAGE }],
    prefer_related_applications: false,
  };
}
