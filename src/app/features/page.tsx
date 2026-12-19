import { Info } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { PlayBadge } from "@/components/play-badge";
import { CheckList, Container, CtaBand, PageHero, PhoneShot, RelatedLinks, TrustChips } from "@/components/ui";
import { featureGroups } from "@/content/features";
import { breadcrumbLd, ldGraph, pageMetadata, webPageLd } from "@/lib/seo";

const title = "POS Features: Checkout, Inventory & Reports";
const description =
  "Every ScanSell POS feature: barcode scanning, inventory and stock control, GST/VAT receipts, Bluetooth printing, customer credit and sales reports. Free.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/features",
  keywords: [
    "pos features",
    "point of sale features",
    "barcode scanner app",
    "inventory app",
    "receipt printing app",
    "sales report app",
  ],
});

export default function FeaturesPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Features", path: "/features" },
  ];
  return (
    <>
      <JsonLd data={ldGraph(webPageLd({ path: "/features", title, description }), breadcrumbLd(crumbs))} />

      <PageHero
        crumbs={crumbs}
        eyebrow="Features"
        title="Every POS feature a small shop needs, free to start"
        intro="ScanSell POS combines a fast checkout, inventory management, tax-ready receipts, customer credit and sales reports in one Android app that works offline."
      >
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <PlayBadge placement="features_hero" size="lg" />
          <TrustChips />
        </div>
        <nav aria-label="Feature sections" className="mt-10">
          <ul className="flex flex-wrap gap-2">
            {featureGroups.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`} className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-white px-4 py-2 text-sm font-bold text-ink transition hover:bg-hi">
                  <g.icon className="size-4" aria-hidden />
                  {g.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <div>
        {featureGroups.map((g, i) => (
          <section
            key={g.id}
            id={g.id}
            aria-labelledby={`${g.id}-title`}
            className={`scroll-mt-16 py-20 sm:py-24 ${i % 2 === 1 ? "border-y-2 border-ink bg-panel" : "bg-white"}`}
          >
            <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <span className="grid size-12 place-items-center rounded-2xl border-2 border-ink bg-hi text-ink shadow-[3px_3px_0_var(--color-ink)]">
                  <g.icon className="size-6" aria-hidden />
                </span>
                <h2 id={`${g.id}-title`} className="mt-6 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                  <span className="mark">{g.title}</span>
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-muted">{g.summary}</p>
                <div className="mt-8">
                  <CheckList items={g.items} />
                </div>
              </div>
              <PhoneShot
                src={g.image}
                alt={g.imageAlt}
                preload={i === 0}
                className={`mx-auto w-full max-w-[300px] ${i % 2 === 1 ? "lg:order-1" : ""}`}
                sizes="(min-width: 1024px) 300px, 70vw"
              />
            </Container>
          </section>
        ))}
      </div>

      <section className="bg-white py-20" aria-labelledby="limits-title">
        <Container>
          <div className="flex gap-4 rounded-3xl border-2 border-ink bg-wash p-7 sm:p-9">
            <Info className="mt-1 size-6 shrink-0 text-ink" aria-hidden />
            <div>
              <h2 id="limits-title" className="text-xl font-bold text-ink">
                What ScanSell POS does not do (yet)
              </h2>
              <p className="mt-3 leading-relaxed text-muted">
                We would rather you know before you download. ScanSell records card payments but does not process them;
                use your own card terminal. Each device keeps its own data, so syncing several tills is not available yet.
                It is an Android app only. It is not a certified fiscal cash register (TSE in Germany, NF525 in France).
              </p>
            </div>
          </div>
        </Container>
      </section>

      <RelatedLinks
        title="Explore by need"
        paths={["/inventory-management-app", "/barcode-scanner-pos", "/receipt-printer-app", "/offline-pos", "/billing-app", "/barcode-label-maker"]}
      />
      <CtaBand placement="features_footer_cta" />
    </>
  );
}
