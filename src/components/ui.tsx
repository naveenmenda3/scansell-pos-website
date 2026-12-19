import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Plus } from "lucide-react";
import type { FaqItem } from "@/content/types";
import { PlayBadge } from "./play-badge";
import { PlayQr } from "./play-qr";
import { Breadcrumbs, type Crumb } from "./breadcrumbs";
import { descriptionFor, labelFor } from "@/content";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

/** Mono tag such as "02 BARCODE SCANNER". */
export function Eyebrow({ children, tone = "light" }: { children: React.ReactNode; tone?: "dark" | "light" | "yellow" }) {
  const cls =
    tone === "dark"
      ? "border-hi/50 bg-hi text-ink"
      : tone === "yellow"
        ? "border-ink bg-ink text-hi"
        : "border-ink bg-hi text-ink";
  return <span className={`tag inline-flex items-center gap-2 rounded-md border-2 px-2.5 py-1 ${cls}`}>{children}</span>;
}

/** Highlight the lead phrase of a heading with the yellow stroke. */
export function Marked({ text, on = "light" }: { text: string; on?: "light" | "yellow" | "ink" }) {
  const m = text.match(/^(.{6,42}?)(,| for | – | - |: | on | in )/);
  let lead = m ? m[1] : text.split(" ").slice(0, 3).join(" ");
  if (lead.length >= text.length) return <>{text}</>;
  const rest = text.slice(lead.length);
  const cls = on === "ink" ? "mark" : on === "yellow" ? "mark-ink" : "mark";
  return (
    <>
      <span className={cls}>{lead}</span>
      {rest}
    </>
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
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      {eyebrow ? <Eyebrow tone={tone === "dark" ? "dark" : "light"}>{eyebrow}</Eyebrow> : null}
      <h2
        id={id}
        className={`mt-4 text-3xl font-extrabold leading-[1.08] tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] ${
          tone === "dark" ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p className={`mt-4 text-lg leading-relaxed text-pretty ${tone === "dark" ? "text-white/75" : "text-muted"}`}>{intro}</p>
      ) : null}
    </div>
  );
}

/** Real app screen inside an ink phone bezel with a hard offset shadow. */
export function PhoneShot({
  src,
  alt,
  preload = false,
  className = "",
  sizes = "(min-width: 1024px) 380px, 80vw",
  tilt = 0,
}: {
  src: string;
  alt: string;
  preload?: boolean;
  className?: string;
  sizes?: string;
  tilt?: number;
}) {
  return (
    <div className={`relative ${className}`} style={tilt ? { transform: `rotate(${tilt}deg)` } : undefined}>
      <div className="rounded-[2.4rem] border-[3px] border-ink bg-ink p-2 shadow-[10px_10px_0_var(--color-hi)]">
        <div className="relative overflow-hidden rounded-[1.9rem] bg-panel">
          <Image
            src={src}
            alt={alt}
            width={720}
            height={1561}
            sizes={sizes}
            preload={preload}
            className="block h-auto w-full"
          />
        </div>
      </div>
    </div>
  );
}

export function CheckList({ items, tone = "light" }: { items: string[]; tone?: "dark" | "light" }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-hi text-ink">
            <Check className="size-3.5" strokeWidth={3.5} aria-hidden />
          </span>
          <span className={tone === "dark" ? "text-white/85" : "text-ink-3"}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function TrustChips({ tone = "light" }: { tone?: "dark" | "light" }) {
  const chips = ["Free to start", "No sign-up", "Works offline", "No ads"];
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2">
      {chips.map((c) => (
        <li key={c} className={`flex items-center gap-1.5 text-sm font-semibold ${tone === "dark" ? "text-white/85" : "text-ink"}`}>
          <Check className={`size-4 ${tone === "dark" ? "text-hi" : "text-ink"}`} strokeWidth={3.5} aria-hidden />
          {c}
        </li>
      ))}
    </ul>
  );
}

/** Accordion built on <details>, so answers are in the HTML and work without JS. */
export function FaqList({ faqs }: { faqs: FaqItem[] }) {
  return (
    <div className="divide-y-2 divide-ink overflow-hidden rounded-3xl border-2 border-ink bg-white shadow-[6px_6px_0_var(--color-ink)]">
      {faqs.map((f, i) => (
        <details key={f.q} id={f.id} className="group scroll-mt-28" open={i === 0 || f.id === "offer"}>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 px-6 py-5 text-left transition-colors hover:bg-wash sm:px-8">
            <h3 className="text-base font-bold text-ink sm:text-lg">{f.q}</h3>
            <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-hi text-ink transition-transform duration-200 group-open:rotate-45">
              <Plus className="size-4" strokeWidth={3} aria-hidden />
            </span>
          </summary>
          <p className="px-6 pb-6 leading-relaxed text-muted sm:px-8">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function RelatedLinks({ paths, title = "Related pages" }: { paths: string[]; title?: string }) {
  if (paths.length === 0) return null;
  return (
    <section aria-labelledby="related-heading" className="bg-panel py-20">
      <Container>
        <h2 id="related-heading" className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          <span className="mark">{title}</span>
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {paths.map((p) => {
            const desc = descriptionFor(p);
            return (
              <li key={p}>
                <Link
                  href={p}
                  className="group flex h-full flex-col rounded-2xl border-2 border-ink bg-white p-6 transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-wash hover:shadow-[5px_5px_0_var(--color-ink)]"
                >
                  <span className="font-bold text-ink">{labelFor(p)}</span>
                  {desc ? <span className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{desc}</span> : null}
                  <span className="tag mt-auto flex items-center gap-1 pt-4 text-ink">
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
  text = "Download ScanSell POS free from Google Play. No sign-up, no ads, no internet needed.",
  placement,
}: {
  title?: string;
  text?: string;
  placement: string;
}) {
  return (
    <section className="bg-panel px-4 pb-20 sm:px-6 lg:px-8" aria-labelledby={`cta-${placement}`}>
      <div className="dots-yellow relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border-2 border-ink bg-hi px-6 py-14 shadow-[8px_8px_0_var(--color-ink)] sm:px-12 lg:py-16">
        <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
          <div className="max-w-2xl">
            <h2 id={`cta-${placement}`} className="text-3xl font-extrabold leading-[1.08] tracking-tight text-ink text-balance sm:text-5xl">
              {title}
            </h2>
            <p className="mt-4 text-lg text-ink/80">{text}</p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <PlayBadge placement={placement} size="lg" />
              <TrustChips />
            </div>
          </div>
          <div className="hidden flex-col items-center gap-3 lg:flex">
            <div className="rotate-3 rounded-2xl bg-white p-3 shadow-[5px_5px_0_var(--color-ink)]">
              <PlayQr size={140} className="border-0" />
            </div>
            <p className="tag text-ink">Scan to install</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Inner-page hero: wash background, mono tag, H1 with a highlighter stroke. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  intro,
  children,
  aside,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  intro?: string;
  children?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className="dots-yellow relative overflow-hidden border-b-2 border-ink bg-wash" aria-labelledby="page-title">
      <Container className={`relative pb-14 pt-8 lg:pb-20 lg:pt-10 ${aside ? "grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]" : ""}`}>
        <div>
          <Breadcrumbs items={crumbs} />
          <div className="mt-8">
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>
          <h1
            id="page-title"
            className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.06] tracking-tight text-ink text-balance sm:text-5xl lg:text-[3.6rem]"
          >
            <Marked text={title} />
          </h1>
          {intro ? <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-3 sm:text-xl">{intro}</p> : null}
          {children}
        </div>
        {aside}
      </Container>
    </section>
  );
}

/** Small real-looking receipt slip, used as a decorative accent. */
export function ReceiptSlip({ className = "" }: { className?: string }) {
  const rows: [string, string][] = [
    ["2 × Flat white", "7.00"],
    ["1 × Banana loaf", "3.50"],
    ["Tax", "0.84"],
  ];
  return (
    <div className={`slip w-52 border-x-2 border-t-2 border-ink px-4 pb-6 pt-4 font-mono text-[0.7rem] text-ink ${className}`} aria-hidden>
      <p className="text-center text-[0.8rem] font-bold tracking-widest">YOUR SHOP</p>
      <div className="my-2 border-t border-dashed border-ink/40" />
      {rows.map(([a, b]) => (
        <p key={a} className="flex justify-between">
          <span>{a}</span>
          <span>{b}</span>
        </p>
      ))}
      <div className="my-2 border-t border-dashed border-ink/40" />
      <p className="flex justify-between text-[0.85rem] font-bold">
        <span>TOTAL</span>
        <span>11.34</span>
      </p>
      <div className="bars mt-3 h-8" />
    </div>
  );
}
