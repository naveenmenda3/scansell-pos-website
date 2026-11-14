import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { LandingPage } from "@/content/types";
import { Breadcrumbs, type Crumb } from "./breadcrumbs";
import { JsonLd } from "./json-ld";
import { PlayBadge } from "./play-badge";
import { PlayQr } from "./play-qr";
import { Container, CtaBand, Eyebrow, FaqList, PhoneShot, RelatedLinks, SectionHeading, TrustChips } from "./ui";
import { breadcrumbLd, faqLd, ldGraph, webPageLd } from "@/lib/seo";

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** One template for every keyword landing page (solutions and industries). */
export function LandingTemplate({
  page,
  path,
  crumbs,
  image,
  placement,
}: {
  page: LandingPage;
  path: string;
  crumbs: Crumb[];
  image: string;
  placement: string;
}) {
  return (
    <>
      <JsonLd
        data={ldGraph(
          webPageLd({ path, title: page.title, description: page.description }),
          breadcrumbLd(crumbs),
          faqLd(page.faqs),
        )}
      />

      {/* Hero */}
      <section className="hero-bg relative overflow-hidden" aria-labelledby="page-title">
        <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden />
        <Container className="relative grid items-center gap-12 pb-16 pt-10 lg:grid-cols-[1.15fr_0.85fr] lg:pb-24 lg:pt-14">
          <div>
            <Breadcrumbs items={crumbs} />
            <div className="mt-8">
              <Eyebrow>{page.eyebrow}</Eyebrow>
            </div>
            <h1
              id="page-title"
              className="mt-5 text-4xl font-extrabold leading-[1.06] tracking-tight text-white text-balance sm:text-5xl lg:text-6xl"
            >
              {page.h1}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">{page.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <PlayBadge placement={placement} size="lg" />
              <Link
                href="/features"
                className="group inline-flex h-16 items-center gap-2 rounded-xl border border-white/15 px-6 font-semibold text-white transition hover:border-scan/60 hover:bg-white/5"
              >
                All features <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </div>
            <div className="mt-8">
              <TrustChips />
            </div>
          </div>
          <PhoneShot
            src={image}
            alt={`ScanSell POS app screen: ${page.eyebrow.toLowerCase()}`}
            preload
            className="mx-auto w-full max-w-[380px]"
            sizes="(min-width: 1024px) 380px, 90vw"
          />
        </Container>
      </section>

      {/* Highlights */}
      <section className="bg-paper py-20 sm:py-24" aria-labelledby="highlights-title">
        <Container>
          <h2 id="highlights-title" className="sr-only">
            Why choose ScanSell POS
          </h2>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {page.highlights.map((h, i) => (
              <li
                key={h.title}
                className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-ledger/25 hover:shadow-xl hover:shadow-ledger/5"
              >
                <span className="grid size-11 place-items-center rounded-2xl bg-linear-to-br from-ledger to-navy-800 text-sm font-extrabold text-white shadow-lg shadow-ledger/25">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-lg font-bold text-ink">{h.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{h.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Main copy + sticky download card */}
      <section className="bg-white py-20 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
          <article className="max-w-3xl">
            {page.sections.map((s, i) => (
              <section key={s.heading} aria-labelledby={slugify(s.heading)} className={i > 0 ? "mt-16" : ""}>
                <h2 id={slugify(s.heading)} className="scroll-mt-24 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                  {s.heading}
                </h2>
                {s.body.map((p) => (
                  <p key={p.slice(0, 40)} className="mt-5 text-[1.0625rem] leading-[1.8] text-slate-700">
                    {p}
                  </p>
                ))}
                {s.bullets?.length ? (
                  <ul className="mt-6 space-y-3 rounded-2xl border border-slate-200 bg-paper p-6">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-slate-700">
                        <Check className="mt-1 size-4 shrink-0 text-ledger" strokeWidth={3} aria-hidden />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </article>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="hero-bg ring-gradient overflow-hidden rounded-3xl p-7 text-white shadow-2xl shadow-navy-900/30">
              <p className="text-sm font-semibold uppercase tracking-widest text-scan">Free download</p>
              <p className="mt-2 text-2xl font-extrabold leading-tight">Get ScanSell POS for Android</p>
              <ul className="mt-5 space-y-2.5 text-sm text-slate-300">
                {["Every feature free", "No account needed", "Works without internet", "7 languages, 9 countries"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check className="size-4 text-scan" strokeWidth={3} aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
              <PlayBadge placement={`${placement}_sidebar`} className="mt-6" />
              <div className="mt-6 hidden items-center gap-4 border-t border-white/10 pt-6 lg:flex">
                <PlayQr size={84} className="p-0.5" />
                <p className="text-sm text-slate-400">Scan with your phone camera to install.</p>
              </div>
            </div>
          </aside>
        </Container>
      </section>

      {/* Steps */}
      <section className="bg-paper py-20 sm:py-24" aria-labelledby="steps-title">
        <Container>
          <SectionHeading id="steps-title" eyebrow="Get started" title="How to get started with ScanSell POS" />
          <ol className={`mt-14 grid gap-5 sm:grid-cols-2 ${page.steps.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {page.steps.map((s, i) => (
              <li key={s.title} className="relative rounded-3xl border border-slate-200 bg-white p-7">
                <span className="text-gradient-sale text-5xl font-extrabold leading-none">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-white py-20 sm:py-24" aria-labelledby="faq-title">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading id="faq-title" align="left" eyebrow="FAQ" title="Frequently asked questions" />
          <FaqList faqs={page.faqs} />
        </Container>
      </section>

      <RelatedLinks paths={page.related} title="Keep exploring" />
      <CtaBand placement={`${placement}_footer_cta`} />
    </>
  );
}
