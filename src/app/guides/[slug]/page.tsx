import { notFound } from "next/navigation";
import { CalendarDays, Check, Clock, Lightbulb } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { PlayBadge } from "@/components/play-badge";
import { Container, CtaBand, FaqList, PageHero, RelatedLinks, SectionHeading } from "@/components/ui";
import { getGuide, guidePath, guides } from "@/content";
import type { GuideBlock } from "@/content/types";
import { articleLd, breadcrumbLd, faqLd, ldGraph, pageMetadata } from "@/lib/seo";

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return pageMetadata({
    title: guide.title,
    description: guide.description,
    path: guidePath(guide.slug),
    keywords: guide.keywords,
    type: "article",
    publishedTime: guide.datePublished,
    modifiedTime: guide.dateModified,
  });
}

function Block({ block }: { block: GuideBlock }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 id={slugify(block.text)} className="mt-14 scroll-mt-24 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          {block.text}
        </h2>
      );
    case "h3":
      return <h3 className="mt-9 text-xl font-bold text-ink">{block.text}</h3>;
    case "p":
      return <p className="mt-5 text-[1.0625rem] leading-[1.8] text-ink-3">{block.text}</p>;
    case "ul":
      return (
        <ul className="mt-5 space-y-3">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 text-[1.0625rem] leading-relaxed text-ink-3">
              <Check className="mt-1.5 size-4 shrink-0 text-ink" strokeWidth={3} aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="mt-5 space-y-4">
          {block.items.map((item, i) => (
            <li key={item} className="flex gap-4 text-[1.0625rem] leading-relaxed text-ink-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-full border-2 border-ink bg-hi text-sm font-bold text-ink">
                {i + 1}
              </span>
              <span className="pt-0.5">{item}</span>
            </li>
          ))}
        </ol>
      );
    case "tip":
      return (
        <aside className="mt-8 flex gap-4 rounded-2xl border border-ink bg-wash p-6">
          <Lightbulb className="mt-0.5 size-5 shrink-0 text-ink" aria-hidden />
          <div>
            <p className="font-semibold text-ink">{block.title}</p>
            <p className="mt-1.5 leading-relaxed text-ink-3">{block.text}</p>
          </div>
        </aside>
      );
  }
}

export default async function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const path = guidePath(guide.slug);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: guide.title, path },
  ];
  const toc = guide.body.filter((b): b is Extract<GuideBlock, { type: "h2" }> => b.type === "h2");

  return (
    <>
      <JsonLd
        data={ldGraph(
          articleLd({
            path,
            headline: guide.h1,
            description: guide.description,
            datePublished: guide.datePublished,
            dateModified: guide.dateModified,
          }),
          breadcrumbLd(crumbs),
          faqLd(guide.faqs),
        )}
      />

      <PageHero crumbs={crumbs} eyebrow="Guide" title={guide.h1} intro={guide.excerpt}>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-ink-3">
          <span className="flex items-center gap-2">
            <Clock className="size-4" aria-hidden /> {guide.readingMinutes} min read
          </span>
          <span className="flex items-center gap-2">
            <CalendarDays className="size-4" aria-hidden /> Updated <time dateTime={guide.dateModified}>{formatDate(guide.dateModified)}</time>
          </span>
          <span>By the ScanSell POS team</span>
        </div>
      </PageHero>

      <section className="bg-white py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-24">
              <p className="text-xs font-semibold uppercase tracking-widest text-ink/50">On this page</p>
              <ul className="mt-4 space-y-2.5 border-l border-line">
                {toc.map((h) => (
                  <li key={h.text}>
                    <a
                      href={`#${slugify(h.text)}`}
                      className="-ml-px block border-l border-transparent pl-4 text-sm leading-snug text-muted transition-colors hover:border-ink hover:text-ink"
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <article className="max-w-3xl">
            {guide.body.map((block, i) => (
              <Block key={i} block={block} />
            ))}

            <div className="on-ink dots-ink mt-16 overflow-hidden rounded-3xl border-2 border-ink bg-ink p-8 text-white shadow-[8px_8px_0_var(--color-hi)]">
              <p className="text-2xl font-extrabold">Try it in your shop today</p>
              <p className="mt-2 text-white/75">
                ScanSell POS is free to download on Google Play. No sign-up, works offline, optional Pro.
              </p>
              <PlayBadge placement={`guide_${guide.slug}`} className="mt-6" />
            </div>
          </article>
        </Container>
      </section>

      {guide.faqs.length ? (
        <section className="bg-panel py-20 sm:py-24" aria-labelledby="faq-title">
          <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeading id="faq-title" align="left" eyebrow="FAQ" title="Common questions" />
            <FaqList faqs={guide.faqs} />
          </Container>
        </section>
      ) : null}

      <RelatedLinks paths={guide.related} title="Related reading" />
      <CtaBand placement={`guide_${guide.slug}_footer_cta`} />
    </>
  );
}
