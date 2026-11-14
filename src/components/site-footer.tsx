import Link from "next/link";
import { Logo } from "./logo";
import { PlayBadge } from "./play-badge";
import { siteConfig } from "@/config/site";
import { guidePath, guides, industries, industryPath, navLabels, solutionPath, solutions } from "@/content";

function Column({ title, links }: { title: string; links: { href: string; label: string; external?: boolean }[] }) {
  return (
    <div>
      <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-400">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            {l.external ? (
              <a href={l.href} className="text-sm text-slate-300 transition-colors hover:text-scan" rel="noopener">
                {l.label}
              </a>
            ) : (
              <Link href={l.href} className="text-sm text-slate-300 transition-colors hover:text-scan">
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  const product = [
    { href: "/features", label: "Features" },
    { href: "/download", label: "Download for Android" },
    { href: "/faq", label: "FAQ" },
    { href: "/guides", label: "Guides" },
    { href: "/industries", label: "Industries" },
  ];
  const legal = [
    siteConfig.privacyPolicyUrl ? { href: siteConfig.privacyPolicyUrl, label: "Privacy Policy", external: true } : null,
    siteConfig.deleteAccountUrl ? { href: siteConfig.deleteAccountUrl, label: "Delete account", external: true } : null,
    siteConfig.supportEmail ? { href: `mailto:${siteConfig.supportEmail}`, label: "Contact support", external: true } : null,
  ].filter((x): x is { href: string; label: string; external: boolean } => x !== null);

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-slate-300">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-scan/50 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_repeat(4,1fr)]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Free point of sale, billing and inventory app for Android. Scan barcodes, print receipts and track stock,
              even offline. {siteConfig.tagline}
            </p>
            <PlayBadge placement="footer" className="mt-6" />
          </div>
          <Column title="Product" links={[...product, ...legal]} />
          <Column
            title="Solutions"
            links={solutions.map((p) => ({ href: solutionPath(p.slug), label: navLabels[solutionPath(p.slug)] ?? p.title }))}
          />
          <Column
            title="Industries"
            links={industries.map((p) => ({ href: industryPath(p.slug), label: navLabels[industryPath(p.slug)] ?? p.title }))}
          />
          <Column title="Guides" links={guides.map((g) => ({ href: guidePath(g.slug), label: g.title }))} />
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {process.env.BUILD_YEAR} {siteConfig.name}. All rights reserved.
          </p>
          <p>Google Play and the Google Play logo are trademarks of Google LLC.</p>
        </div>
      </div>
    </footer>
  );
}
