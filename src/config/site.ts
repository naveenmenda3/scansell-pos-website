/**
 * Site-wide settings. Values that differ per deployment come from
 * environment variables (see .env.example); everything else lives here.
 */

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://scansell.app"
).replace(/\/+$/, "");

export const PLAY_PACKAGE = "com.scansellpos.app";

export const siteConfig = {
  name: "ScanSell POS",
  shortName: "ScanSell",
  /** Store title for the US listing; used in structured data. */
  appName: "ScanSell POS: Cash Register",
  tagline: "Your shop counter, in your pocket.",
  url: siteUrl,
  locale: "en_US",
  /** Default <title> for the home page (≤ 60 characters). */
  defaultTitle: "ScanSell POS – Free POS App & Cash Register for Android",
  /** Default meta description (≤ 155 characters). */
  defaultDescription:
    "Free point of sale app for small businesses. Scan barcodes, print receipts, track inventory and see sales reports, all offline. No sign-up needed.",
  keywords: [
    "pos app",
    "point of sale app",
    "free pos app",
    "pos system for small business",
    "cash register app",
    "inventory management app",
    "barcode scanner pos",
    "billing app",
    "offline pos",
    "android pos",
    "stock management app",
    "receipt printer app",
  ],
  themeColor: "#0B1730",
  playStoreUrl: `https://play.google.com/store/apps/details?id=${PLAY_PACKAGE}`,
  /** Optional: links shown in the footer when set. */
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? "",
  privacyPolicyUrl: process.env.NEXT_PUBLIC_PRIVACY_POLICY_URL ?? "",
  deleteAccountUrl: process.env.NEXT_PUBLIC_DELETE_ACCOUNT_URL ?? "",
  /** Google Search Console HTML-tag verification code (content="..."). */
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "",
  languages: ["English", "Deutsch", "Français", "हिन्दी", "తెలుగు", "ಕನ್ನಡ", "தமிழ்"],
} as const;

/**
 * Google Play link with install attribution. Play Console shows installs per
 * `utm_campaign` under Acquisition reports, so each button says where it was.
 */
export function playStoreLink(placement: string): string {
  const referrer = new URLSearchParams({
    utm_source: "website",
    utm_medium: "button",
    utm_campaign: placement,
  }).toString();
  return `${siteConfig.playStoreUrl}&referrer=${encodeURIComponent(referrer)}`;
}

export function absoluteUrl(path = "/"): string {
  if (path === "/" || path === "") return siteConfig.url;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
