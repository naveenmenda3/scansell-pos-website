import Link from "next/link";
import { Logo } from "./logo";
import { PlayBadge } from "./play-badge";
import { siteConfig } from "@/config/site";
import {
  countries,
  countryPath,
  guidePath,
  guides,
  industries,
  industryPath,
  navLabels,
  solutionPath,
  solutions,
} from "@/content";

type FooterLink = { href: string; label: string; external?: boolean };

function Column({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div>
      <h2 className="tag text-hi">{title}</h2>
      <ul className="mt-4 space-y-2">
        {links.map((l) => (
          <li key={l.href}>
            {l.external ? (
              <a href={l.href} className="text-sm text-white/75 transition-colors hover:text-hi" rel="noopener">
                {l.label}
              </a>
            ) : (
              <Link href={l.href} className="text-sm text-white/75 transition-colors hover:text-hi">
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

const lbl = (path: string, fallback: string) => navLabels[path] ?? fallback;

export function SiteFooter() {
  const product: FooterLink[] = [
    { href: "/features", label: "Features" },
    { href: "/download", label: "Download for Android" },
    { href: "/faq", label: "FAQ" },
    { href: "/guides", label: "Guides" },
    { href: "/industries", label: "All shop types" },
    { href: "/countries", label: "All countries" },
  ];
  const legal = [
    siteConfig.privacyPolicyUrl ? { href: siteConfig.privacyPolicyUrl, label: "Privacy Policy", external: true } : null,
    siteConfig.deleteAccountUrl ? { href: siteConfig.deleteAccountUrl, label: "Delete account", external: true } : null,
    siteConfig.supportEmail ? { href: `mailto:${siteConfig.supportEmail}`, label: "Contact support", external: true } : null,
  ].filter((x): x is FooterLink & { external: boolean } => x !== null);

  return (
    <footer className="on-ink dots-ink relative overflow-hidden bg-ink text-white">
      <div className="h-3 bars-hi" aria-hidden />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_repeat(5,1fr)]">
          <div className="max-w-sm">
            <Logo tone="light" />
            <p className="mt-4 text-sm leading-relaxed text-white/65">
              Free point of sale, billing and inventory app for Android. Scan barcodes, print receipts and track stock,
              even offline. {siteConfig.tagline}
            </p>
            <PlayBadge placement="footer" className="mt-6" />
          </div>
          <Column title="Product" links={[...product, ...legal]} />
          <Column title="Solutions" links={solutions.map((p) => ({ href: solutionPath(p.slug), label: lbl(solutionPath(p.slug), p.title) }))} />
          <Column title="Shop types" links={industries.map((p) => ({ href: industryPath(p.slug), label: lbl(industryPath(p.slug), p.title) }))} />
          <Column title="Countries" links={countries.map((p) => ({ href: countryPath(p.slug), label: lbl(countryPath(p.slug), p.title) }))} />
          <Column title="Guides" links={guides.map((g) => ({ href: guidePath(g.slug), label: g.title }))} />
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/15 pt-8 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {process.env.BUILD_YEAR} {siteConfig.name}. All rights reserved.
          </p>
          <p>Google Play and the Google Play logo are trademarks of Google LLC.</p>
        </div>
      </div>
    </footer>
  );
}
