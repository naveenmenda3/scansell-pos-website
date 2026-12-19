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
  defaultTitle: "Free POS App for Android – Barcode Scanner & Register",
  /** Default meta description (≤ 155 characters). */
  defaultDescription:
    "Free POS app for small shops: scan barcodes with your phone, print receipts, track stock and see daily sales. Works offline, no sign-up, no ads.",
  keywords: [
    "pos app",
    "point of sale app",
    "free pos",
    "free pos app",
    "free pos system",
    "free pos software",
    "free pos for small business",
    "barcode scanner pos",
    "barcode scanner app",
    "pos system for small business",
    "cash register app",
    "inventory management app",
    "billing app",
    "offline pos",
    "android pos",
    "stock management app",
    "receipt printer app",
  ],
  themeColor: "#FFCC33",
  playStoreUrl: `https://play.google.com/store/apps/details?id=${PLAY_PACKAGE}`,
  /** Optional: links shown in the footer when set. */
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? "",
  privacyPolicyUrl: process.env.NEXT_PUBLIC_PRIVACY_POLICY_URL ?? "",
  deleteAccountUrl: process.env.NEXT_PUBLIC_DELETE_ACCOUNT_URL ?? "",
  /** Google Search Console HTML-tag verification code (content="..."). */
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "",
  /**
   * New-user offer shown in the banner at the top of every page. The offer
   * itself (a new-customer discount on the yearly plan, plus a free trial)
   * must exist in Google Play Console. Set `enabled: false` to hide the
   * banner. The countdown restarts every local midnight.
   */
  offer: {
    enabled: true,
    percentOff: 70,
    plan: "yearly",
    headline: "New here? 70% off the yearly plan + a free trial",
  },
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
