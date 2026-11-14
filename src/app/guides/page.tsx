import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { Container, CtaBand, Eyebrow } from "@/components/ui";
import { absoluteUrl } from "@/config/site";
import { guidePath, guides } from "@/content";
import { breadcrumbLd, ldGraph, pageMetadata } from "@/lib/seo";

const title = "POS & Small Business Guides";
const description =
  "Practical guides for small shop owners: how to choose a POS system, manage inventory, set up a market stall till, make GST invoices and print receipts.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/guides",
  keywords: ["pos guide", "small business guide", "how to choose a pos system", "inventory management tips"],
});

export default function GuidesIndex() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
  ];
  return (
    <>
      <JsonLd
        data={ldGraph(breadcrumbLd(crumbs), {
          "@type": "CollectionPage",
          name: title,
          description,
          url: absoluteUrl("/guides"),
          hasPart: guides.map((g) => ({ "@type": "Article", headline: g.h1, url: absoluteUrl(guidePath(g.slug)) })),
        })}
      />
      <section className="hero-bg relative overflow-hidden" aria-labelledby="page-title">
        <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden />
        <Container className="relative pb-16 pt-10 lg:pb-20 lg:pt-14">
          <Breadcrumbs items={crumbs} />
          <div className="mt-8 max-w-3xl">
            <Eyebrow>Guides</Eyebrow>
            <h1 id="page-title" className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Guides for small shop owners
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-300 sm:text-xl">{description}</p>
          </div>
        </Container>
      </section>
      <section className="bg-paper py-20 sm:py-24">
        <Container>
          <ul className="grid gap-6 md:grid-cols-2">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link
                  href={guidePath(g.slug)}
                  className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:border-ledger/30 hover:shadow-xl"
                >
                  <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-ledger">
                    <Clock className="size-3.5" aria-hidden /> {g.readingMinutes} min read
                  </span>
                  <h2 className="mt-4 text-2xl font-extrabold leading-snug tracking-tight text-ink group-hover:text-ledger">{g.h1}</h2>
                  <p className="mt-3 leading-relaxed text-slate-600">{g.excerpt}</p>
                  <span className="mt-auto flex items-center gap-1 pt-6 font-semibold text-ledger">
                    Read the guide <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <CtaBand placement="guides_index" />
    </>
  );
}
