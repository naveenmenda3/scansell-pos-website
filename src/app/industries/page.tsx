import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { Container, CtaBand, Eyebrow } from "@/components/ui";
import { absoluteUrl } from "@/config/site";
import { industries, industryPath, navLabels } from "@/content";
import { breadcrumbLd, ldGraph, pageMetadata } from "@/lib/seo";

const title = "POS System by Industry: Shops, Cafés & More";
const description =
  "A free POS app for retail stores, cafés, food trucks, market stalls, grocery and kirana stores, bakeries and boutiques. See how ScanSell fits your shop.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/industries",
  keywords: ["pos for retail", "cafe pos", "food truck pos", "market stall pos", "grocery store pos", "bakery pos", "boutique pos"],
});

export default function IndustriesIndex() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Industries", path: "/industries" },
  ];
  return (
    <>
      <JsonLd
        data={ldGraph(breadcrumbLd(crumbs), {
          "@type": "CollectionPage",
          name: title,
          description,
          url: absoluteUrl("/industries"),
        })}
      />
      <section className="hero-bg relative overflow-hidden" aria-labelledby="page-title">
        <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden />
        <Container className="relative pb-16 pt-10 lg:pb-20 lg:pt-14">
          <Breadcrumbs items={crumbs} />
          <div className="mt-8 max-w-3xl">
            <Eyebrow>Industries</Eyebrow>
            <h1 id="page-title" className="mt-5 text-4xl font-extrabold tracking-tight text-white text-balance sm:text-5xl lg:text-6xl">
              A POS system for every kind of small business
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-300 sm:text-xl">{description}</p>
          </div>
        </Container>
      </section>
      <section className="bg-paper py-20 sm:py-24">
        <Container>
          <ul className="grid gap-6 md:grid-cols-2">
            {industries.map((p) => (
              <li key={p.slug}>
                <Link
                  href={industryPath(p.slug)}
                  className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:border-ledger/30 hover:shadow-xl"
                >
                  <span className="text-xs font-semibold uppercase tracking-widest text-ledger">{navLabels[industryPath(p.slug)]}</span>
                  <h2 className="mt-3 text-2xl font-extrabold leading-snug tracking-tight text-ink group-hover:text-ledger">{p.h1}</h2>
                  <p className="mt-3 leading-relaxed text-slate-600">{p.intro}</p>
                  <span className="mt-auto flex items-center gap-1 pt-6 font-semibold text-ledger">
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
