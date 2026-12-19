import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { Container, CtaBand, PageHero } from "@/components/ui";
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
      <PageHero crumbs={crumbs} eyebrow="Guides" title="Guides for small shop owners" intro={description} />
      <section className="bg-panel py-20 sm:py-24">
        <Container>
          <ul className="grid gap-6 md:grid-cols-2">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link
                  href={guidePath(g.slug)}
                  className="group flex h-full flex-col rounded-3xl border-2 border-ink bg-white p-8 transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-wash hover:shadow-[6px_6px_0_var(--color-ink)]"
                >
                  <span className="tag flex items-center gap-2 text-ink/60">
                    <Clock className="size-3.5" aria-hidden /> {g.readingMinutes} min read
                  </span>
                  <h2 className="mt-4 text-2xl font-extrabold leading-snug tracking-tight text-ink">{g.h1}</h2>
                  <p className="mt-3 leading-relaxed text-muted">{g.excerpt}</p>
                  <span className="tag mt-auto flex items-center gap-1 pt-6 text-ink">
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
