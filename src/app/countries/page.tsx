import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { Container, CtaBand, PageHero } from "@/components/ui";
import { absoluteUrl } from "@/config/site";
import { countries, countryPath, navLabels } from "@/content";
import { breadcrumbLd, ldGraph, pageMetadata } from "@/lib/seo";

const title = "Free POS App by Country: US, UK, CA, AU, NZ, IE, IN";
const description =
  "Free POS app set up for your country: local currency, sales tax, VAT or GST, payment methods and receipts for the US, UK, Canada, Australia, NZ, Ireland and India.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/countries",
  keywords: ["free pos app usa", "free pos app uk", "free pos app canada", "free pos app australia", "free pos app india", "pos app by country"],
});

export default function CountriesIndex() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Countries", path: "/countries" },
  ];
  return (
    <>
      <JsonLd data={ldGraph(breadcrumbLd(crumbs), { "@type": "CollectionPage", name: title, description, url: absoluteUrl("/countries") })} />
      <PageHero crumbs={crumbs} eyebrow="Countries" title="A free POS app set up for your country" intro={description} />
      <section className="bg-panel py-20 sm:py-24">
        <Container>
          <ul className="grid gap-6 md:grid-cols-2">
            {countries.map((p) => (
              <li key={p.slug}>
                <Link
                  href={countryPath(p.slug)}
                  className="group flex h-full flex-col rounded-3xl border-2 border-ink bg-white p-8 transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-wash hover:shadow-[6px_6px_0_var(--color-ink)]"
                >
                  <span className="tag text-ink/60">{navLabels[countryPath(p.slug)]}</span>
                  <h2 className="mt-3 text-2xl font-extrabold leading-snug tracking-tight text-ink">{p.h1}</h2>
                  <p className="mt-3 leading-relaxed text-muted">{p.intro}</p>
                  <span className="tag mt-auto flex items-center gap-1 pt-6 text-ink">
                    See your country <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <CtaBand placement="countries_index" />
    </>
  );
}
