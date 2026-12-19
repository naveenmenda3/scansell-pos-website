import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { LandingPage } from "@/content/types";
import type { Crumb } from "./breadcrumbs";
import { JsonLd } from "./json-ld";
import { PlayBadge } from "./play-badge";
import { PlayQr } from "./play-qr";
import { Container, CtaBand, FaqList, PageHero, PhoneShot, RelatedLinks, SectionHeading, TrustChips } from "./ui";
import { breadcrumbLd, faqLd, ldGraph, webPageLd } from "@/lib/seo";

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** One template for every keyword landing page (solutions, shop types, countries). */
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
        data={ldGraph(webPageLd({ path, title: page.title, description: page.description }), breadcrumbLd(crumbs), faqLd(page.faqs))}
      />

      <PageHero
        crumbs={crumbs}
        eyebrow={page.eyebrow}
        title={page.h1}
        intro={page.intro}
        aside={
          <PhoneShot
            src={image}
            alt={`ScanSell POS app screen: ${page.eyebrow.toLowerCase()}`}
            preload
            tilt={2}
            className="mx-auto w-full max-w-[300px]"
            sizes="(min-width: 1024px) 300px, 70vw"
          />
        }
      >
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <PlayBadge placement={placement} size="lg" />
          <Link href="/features" className="btn btn-line group h-16 bg-white px-6">
            All features <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
        <div className="mt-8">
          <TrustChips />
        </div>
      </PageHero>

      {/* Highlights */}
      <section className="bg-white py-20 sm:py-24" aria-labelledby="highlights-title">
        <Container>
          <h2 id="highlights-title" className="sr-only">
            Why choose ScanSell POS
          </h2>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {page.highlights.map((h, i) => (
              <li
                key={h.title}
                className="rounded-3xl border-2 border-ink bg-white p-7 transition duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-wash hover:shadow-[6px_6px_0_var(--color-ink)]"
              >
                <span className="tag grid size-11 place-items-center rounded-xl bg-ink text-hi">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 text-lg font-extrabold text-ink">{h.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{h.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Main copy + sticky download card */}
      <section className="border-y-2 border-ink bg-panel py-20 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
          <article className="max-w-3xl">
            {page.sections.map((s, i) => (
              <section key={s.heading} aria-labelledby={slugify(s.heading)} className={i > 0 ? "mt-16" : ""}>
                <h2 id={slugify(s.heading)} className="scroll-mt-28 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                  {s.heading}
                </h2>
                {s.body.map((p) => (
                  <p key={p.slice(0, 40)} className="mt-5 text-[1.0625rem] leading-[1.8] text-ink-3">
                    {p}
                  </p>
                ))}
                {s.bullets?.length ? (
                  <ul className="mt-6 space-y-3 rounded-2xl border-2 border-ink bg-white p-6">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-ink-3">
                        <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-hi text-ink">
                          <Check className="size-3.5" strokeWidth={3.5} aria-hidden />
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </article>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="on-ink dots-ink overflow-hidden rounded-3xl border-2 border-ink bg-ink p-7 text-white shadow-[8px_8px_0_var(--color-hi)]">
              <p className="tag text-hi">Free download</p>
              <p className="mt-2 text-2xl font-extrabold leading-tight">Get ScanSell POS for Android</p>
              <ul className="mt-5 space-y-2.5 text-sm text-white/80">
                {["Free to start", "No account needed", "Works without internet", "7 languages, 9 countries"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check className="size-4 text-hi" strokeWidth={3.5} aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
              <PlayBadge placement={`${placement}_sidebar`} className="mt-6" />
              <div className="mt-6 hidden items-center gap-4 border-t border-white/15 pt-6 lg:flex">
                <PlayQr size={84} className="border-0 p-0.5" />
                <p className="text-sm text-white/65">Scan with your phone camera to install.</p>
              </div>
            </div>
          </aside>
        </Container>
      </section>

      {/* Steps */}
      <section className="bg-white py-20 sm:py-24" aria-labelledby="steps-title">
        <Container>
          <SectionHeading id="steps-title" eyebrow="Get started" title="How to get started with ScanSell POS" />
          <ol className={`mt-14 grid gap-5 sm:grid-cols-2 ${page.steps.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {page.steps.map((s, i) => (
              <li key={s.title} className="relative rounded-3xl border-2 border-ink bg-wash p-7">
                <span className="mark text-5xl font-extrabold leading-none">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 text-lg font-extrabold text-ink">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-3">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* FAQ */}
      <section className="border-t-2 border-ink bg-panel py-20 sm:py-24" aria-labelledby="faq-title">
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
