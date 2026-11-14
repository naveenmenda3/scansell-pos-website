import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Plus } from "lucide-react";
import type { FaqItem } from "@/content/types";
import { PlayBadge } from "./play-badge";
import { PlayQr } from "./play-qr";
import { descriptionFor, labelFor } from "@/content";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, tone = "dark" }: { children: React.ReactNode; tone?: "dark" | "light" }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] ${
        tone === "dark"
          ? "border border-scan/25 bg-scan/10 text-scan"
          : "border border-ledger/15 bg-mint/60 text-ledger"
      }`}
    >
      <span className={`size-1.5 rounded-full ${tone === "dark" ? "bg-scan shadow-[0_0_8px_2px_rgba(45,212,191,0.7)]" : "bg-ledger"}`} />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "light",
  align = "center",
  id,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  tone?: "dark" | "light";
  align?: "center" | "left";
  id?: string;
}) {
  return (
    <div className={`${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}`}>
      {eyebrow ? <Eyebrow tone={tone === "dark" ? "dark" : "light"}>{eyebrow}</Eyebrow> : null}
      <h2
        id={id}
        className={`mt-4 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1] ${
          tone === "dark" ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p className={`mt-4 text-lg leading-relaxed text-pretty ${tone === "dark" ? "text-slate-300" : "text-slate-600"}`}>{intro}</p>
      ) : null}
    </div>
  );
}

/** Phone screenshot (cropped store art) on a dark stage with a teal glow. */
export function PhoneShot({
  src,
  alt,
  preload = false,
  className = "",
  sizes = "(min-width: 1024px) 440px, 90vw",
}: {
  src: string;
  alt: string;
  preload?: boolean;
  className?: string;
  sizes?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute -inset-6 rounded-[3rem] bg-glow/25 blur-3xl" aria-hidden />
      <div className="ring-gradient relative overflow-hidden rounded-[2.25rem] bg-navy-900 pt-6 shadow-2xl shadow-black/40">
        <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent via-scan to-transparent" />
        <Image
          src={src}
          alt={alt}
          width={660}
          height={1001}
          sizes={sizes}
          preload={preload}
          className="fade-bottom relative mx-auto h-auto w-full"
        />
      </div>
    </div>
  );
}

export function CheckList({ items, tone = "light" }: { items: string[]; tone?: "dark" | "light" }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${
              tone === "dark" ? "bg-scan/15 text-scan" : "bg-mint text-ledger"
            }`}
          >
            <Check className="size-3.5" strokeWidth={3} aria-hidden />
          </span>
          <span className={tone === "dark" ? "text-slate-300" : "text-slate-700"}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function TrustChips({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const chips = ["Free, no subscription", "No sign-up", "Works offline", "No ads"];
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2">
      {chips.map((c) => (
        <li key={c} className={`flex items-center gap-1.5 text-sm ${tone === "dark" ? "text-slate-300" : "text-slate-600"}`}>
          <Check className={`size-4 ${tone === "dark" ? "text-scan" : "text-ledger"}`} strokeWidth={3} aria-hidden />
          {c}
        </li>
      ))}
    </ul>
  );
}

/** Accordion built on <details>, so answers are in the HTML and work without JS. */
export function FaqList({ faqs }: { faqs: FaqItem[] }) {
  return (
    <div className="divide-y divide-slate-200 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      {faqs.map((f, i) => (
        <details key={f.q} className="group" open={i === 0}>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 px-6 py-5 text-left transition-colors hover:bg-slate-50 sm:px-8">
            <h3 className="text-base font-semibold text-ink sm:text-lg">{f.q}</h3>
            <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-mint text-ledger transition-transform duration-200 group-open:rotate-45">
              <Plus className="size-4" strokeWidth={2.5} aria-hidden />
            </span>
          </summary>
          <p className="px-6 pb-6 leading-relaxed text-slate-600 sm:px-8">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function RelatedLinks({ paths, title = "Related pages" }: { paths: string[]; title?: string }) {
  if (paths.length === 0) return null;
  return (
    <section aria-labelledby="related-heading" className="bg-paper py-20">
      <Container>
        <h2 id="related-heading" className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          {title}
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {paths.map((p) => {
            const desc = descriptionFor(p);
            return (
              <li key={p}>
                <Link
                  href={p}
                  className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-ledger/30 hover:shadow-lg"
                >
                  <span className="font-semibold text-ink group-hover:text-ledger">{labelFor(p)}</span>
                  {desc ? <span className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">{desc}</span> : null}
                  <span className="mt-auto flex items-center gap-1 pt-4 text-sm font-semibold text-ledger">
                    Read more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

/** Closing download band used at the bottom of every page. */
export function CtaBand({
  title = "Start selling in the next five minutes",
  text = "Download ScanSell POS free from Google Play. No sign-up, no subscription, no internet needed.",
  placement,
}: {
  title?: string;
  text?: string;
  placement: string;
}) {
  return (
    <section className="bg-paper px-4 pb-20 sm:px-6 lg:px-8" aria-labelledby={`cta-${placement}`}>
      <div className="hero-bg ring-gradient relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] px-6 py-14 sm:px-12 lg:py-16">
        <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
          <div className="max-w-2xl">
            <h2 id={`cta-${placement}`} className="text-3xl font-extrabold tracking-tight text-white text-balance sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-lg text-slate-300">{text}</p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <PlayBadge placement={placement} size="lg" />
              <TrustChips />
            </div>
          </div>
          <div className="hidden flex-col items-center gap-3 lg:flex">
            <PlayQr size={148} className="p-1 shadow-2xl shadow-black/40" />
            <p className="text-sm text-slate-400">Scan to install on your phone</p>
          </div>
        </div>
      </div>
    </section>
  );
}
