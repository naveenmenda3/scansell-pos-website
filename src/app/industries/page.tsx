import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { Container, CtaBand, PageHero } from "@/components/ui";
import { absoluteUrl } from "@/config/site";
import { industries, industryPath, navLabels } from "@/content";
import { breadcrumbLd, ldGraph, pageMetadata } from "@/lib/seo";

const title = "Free POS App for Every Kind of Shop";
const description =
  "A free POS app for florists, pet stores, cafés, food trucks, market stalls, grocery, clothing and more. See how ScanSell fits the way your shop sells.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/industries",
  keywords: ["pos for retail", "free pos for shops", "cafe pos", "florist pos", "pet store pos", "market stall pos", "grocery store pos"],
});

export default function IndustriesIndex() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Shop types", path: "/industries" },
  ];
  return (
    <>
      <JsonLd data={ldGraph(breadcrumbLd(crumbs), { "@type": "CollectionPage", name: title, description, url: absoluteUrl("/industries") })} />
      <PageHero crumbs={crumbs} eyebrow="Shop types" title="A free POS app for every kind of small shop" intro={description} />
      <section className="bg-panel py-20 sm:py-24">
        <Container>
          <ul className="grid gap-6 md:grid-cols-2">
            {industries.map((p) => (
              <li key={p.slug}>
                <Link
                  href={industryPath(p.slug)}
                  className="group flex h-full flex-col rounded-3xl border-2 border-ink bg-white p-8 transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-wash hover:shadow-[6px_6px_0_var(--color-ink)]"
                >
                  <span className="tag text-ink/60">{navLabels[industryPath(p.slug)]}</span>
                  <h2 className="mt-3 text-2xl font-extrabold leading-snug tracking-tight text-ink">{p.h1}</h2>
                  <p className="mt-3 leading-relaxed text-muted">{p.intro}</p>
                  <span className="tag mt-auto flex items-center gap-1 pt-6 text-ink">
                    See how it works <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <CtaBand placement="industries_index" />
    </>
  );
}
