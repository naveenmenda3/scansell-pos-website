import Link from "next/link";
import { ChevronDown, Download } from "lucide-react";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { countries, countryPath, industries, industryPath, navLabels, solutionPath, solutions } from "@/content";

const label = (path: string, fallback: string) => navLabels[path] ?? fallback;
const solutionLinks = solutions.map((p) => ({ href: solutionPath(p.slug), label: label(solutionPath(p.slug), p.title) }));
const industryLinks = industries.map((p) => ({ href: industryPath(p.slug), label: label(industryPath(p.slug), p.title) }));
const countryLinks = countries.map((p) => ({ href: countryPath(p.slug), label: label(countryPath(p.slug), p.title) }));

const navLink =
  "rounded-lg px-3 py-2 text-sm font-semibold text-ink/75 transition-colors hover:bg-hi/40 hover:text-ink";

function Dropdown({
  name,
  links,
  columns = 2,
  footer,
}: {
  name: string;
  links: { href: string; label: string }[];
  columns?: 1 | 2 | 3;
  footer?: { href: string; label: string };
}) {
  const cols = columns === 3 ? "grid-cols-3" : columns === 2 ? "grid-cols-2" : "grid-cols-1";
  const width = columns === 3 ? "w-[44rem]" : columns === 2 ? "w-[30rem]" : "w-72";
  return (
    <div className="group relative">
      <button type="button" className={`${navLink} flex items-center gap-1 group-focus-within:bg-hi/40 group-focus-within:text-ink`} aria-haspopup="true">
        {name}
        <ChevronDown className="size-4 transition-transform group-focus-within:rotate-180 group-hover:rotate-180" aria-hidden />
      </button>
      <div
        className={`invisible absolute left-1/2 top-full z-50 ${width} -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100`}
      >
        <div className="rounded-2xl border-2 border-ink bg-white p-3 shadow-[6px_6px_0_var(--color-ink)]">
          <ul className={`grid ${cols} gap-0.5`}>
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="block rounded-lg px-3 py-2 text-sm font-medium text-ink/80 transition-colors hover:bg-hi hover:text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          {footer ? (
            <Link href={footer.href} className="tag mt-2 block rounded-lg border-t-2 border-dashed border-line px-3 pb-1 pt-3 text-ink hover:text-ink/60">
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
    <header className="sticky top-0 z-40 border-b-2 border-ink">
      {/* Blur lives on a separate layer: backdrop-filter on the header itself would
          trap the mobile menu's position:fixed panel inside the 64px header. */}
      <div className="absolute inset-0 -z-10 bg-white/95 backdrop-blur-xl" aria-hidden />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-hi focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          <Link href="/features" className={navLink}>
            Features
          </Link>
          <Dropdown name="Solutions" links={solutionLinks} columns={2} />
          <Dropdown name="Shop types" links={industryLinks} columns={2} footer={{ href: "/industries", label: "All shop types" }} />
          <Dropdown name="Countries" links={countryLinks} columns={1} footer={{ href: "/countries", label: "All countries" }} />
          <Link href="/guides" className={navLink}>
            Guides
          </Link>
          <Link href="/faq" className={navLink}>
            FAQ
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/download" className="btn btn-hi hidden px-4 py-2.5 text-sm sm:inline-flex">
            <Download className="size-4" aria-hidden />
            Download free
          </Link>
          <MobileMenu solutions={solutionLinks} industries={industryLinks} countries={countryLinks} />
        </div>
      </div>
    </header>
  );
}
