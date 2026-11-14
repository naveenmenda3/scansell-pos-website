import Link from "next/link";
import { ChevronDown, Download } from "lucide-react";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { industries, industryPath, navLabels, solutionPath, solutions } from "@/content";

const solutionLinks = solutions.map((p) => ({ href: solutionPath(p.slug), label: navLabels[solutionPath(p.slug)] ?? p.title }));
const industryLinks = industries.map((p) => ({ href: industryPath(p.slug), label: navLabels[industryPath(p.slug)] ?? p.title }));

function Dropdown({ label, links, footer }: { label: string; links: { href: string; label: string }[]; footer?: { href: string; label: string } }) {
  return (
    <div className="group relative">
      <button
        type="button"
        className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white group-focus-within:text-white"
        aria-haspopup="true"
      >
        {label}
        <ChevronDown className="size-4 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden />
      </button>
      <div className="invisible absolute left-1/2 top-full z-50 w-[30rem] -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
        <div className="ring-gradient rounded-2xl bg-navy-900/95 p-3 shadow-2xl shadow-black/50 backdrop-blur-xl">
          <ul className="grid grid-cols-2 gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="block rounded-lg px-3 py-2 text-sm text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          {footer ? (
            <Link
              href={footer.href}
              className="mt-2 block rounded-lg border-t border-white/5 px-3 pt-3 pb-1 text-sm font-semibold text-scan hover:text-white"
            >
              {footer.label} →
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07]">
      {/* Blur lives on a separate layer: backdrop-filter on the header itself would
          trap the mobile menu's position:fixed panel inside the 64px header. */}
      <div className="absolute inset-0 -z-10 bg-navy-950/90 backdrop-blur-xl supports-backdrop-filter:bg-navy-950/80" aria-hidden />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-scan focus:px-4 focus:py-2 focus:text-navy-950"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          <Link href="/features" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white">
            Features
          </Link>
          <Dropdown label="Solutions" links={solutionLinks} />
          <Dropdown label="Industries" links={industryLinks} footer={{ href: "/industries", label: "All industries" }} />
          <Link href="/guides" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white">
            Guides
          </Link>
          <Link href="/faq" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white">
            FAQ
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/download"
            className="hidden items-center gap-2 rounded-full bg-scan px-4 py-2 text-sm font-semibold text-navy-950 shadow-[0_0_24px_-6px_rgba(45,212,191,0.8)] transition hover:bg-white sm:inline-flex"
          >
            <Download className="size-4" aria-hidden />
            Download free
          </Link>
          <MobileMenu solutions={solutionLinks} industries={industryLinks} />
        </div>
      </div>
    </header>
  );
}
