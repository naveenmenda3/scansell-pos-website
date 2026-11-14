import { Info } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { PlayBadge } from "@/components/play-badge";
import { CheckList, Container, CtaBand, Eyebrow, PhoneShot, RelatedLinks, TrustChips } from "@/components/ui";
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

      <section className="hero-bg relative overflow-hidden" aria-labelledby="page-title">
        <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden />
        <Container className="relative pb-16 pt-10 lg:pb-20 lg:pt-14">
          <Breadcrumbs items={crumbs} />
          <div className="mt-8 max-w-3xl">
            <Eyebrow>Features</Eyebrow>
            <h1 id="page-title" className="mt-5 text-4xl font-extrabold leading-[1.06] tracking-tight text-white text-balance sm:text-5xl lg:text-6xl">
              Every POS feature a small shop needs. <span className="text-gradient-sale">All free.</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-300 sm:text-xl">
              ScanSell POS combines a fast checkout, inventory management, tax-ready receipts, customer credit and sales
              reports in one Android app that works offline.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <PlayBadge placement="features_hero" size="lg" />
              <TrustChips />
            </div>
          </div>
          <nav aria-label="Feature sections" className="mt-12">
            <ul className="flex flex-wrap gap-2">
              {featureGroups.map((g) => (
                <li key={g.id}>
                  <a
                    href={`#${g.id}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-scan/50 hover:text-white"
                  >
                    <g.icon className="size-4 text-scan" aria-hidden />
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </section>

      <div className="bg-paper">
        {featureGroups.map((g, i) => (
          <section
            key={g.id}
            id={g.id}
            aria-labelledby={`${g.id}-title`}
            className={`scroll-mt-16 py-20 sm:py-24 ${i % 2 === 1 ? "bg-white" : ""}`}
          >
            <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <span className="grid size-12 place-items-center rounded-2xl bg-linear-to-br from-ledger to-navy-800 text-white shadow-lg shadow-ledger/25">
                  <g.icon className="size-6" aria-hidden />
                </span>
                <h2 id={`${g.id}-title`} className="mt-6 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                  {g.title}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-slate-600">{g.summary}</p>
                <div className="mt-8">
                  <CheckList items={g.items} />
                </div>
              </div>
              <PhoneShot
                src={g.image}
                alt={g.imageAlt}
                preload={i === 0}
                className={`mx-auto w-full max-w-[360px] ${i % 2 === 1 ? "lg:order-1" : ""}`}
                sizes="(min-width: 1024px) 360px, 90vw"
              />
            </Container>
          </section>
        ))}
      </div>

      <section className="bg-white pb-20" aria-labelledby="limits-title">
        <Container>
          <div className="flex gap-4 rounded-3xl border border-slate-200 bg-paper p-7 sm:p-9">
            <Info className="mt-1 size-6 shrink-0 text-ledger" aria-hidden />
            <div>
              <h2 id="limits-title" className="text-xl font-bold text-ink">
                What ScanSell POS does not do (yet)
              </h2>
              <p className="mt-3 leading-relaxed text-slate-600">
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
