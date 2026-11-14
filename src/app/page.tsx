import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CircleCheck,
  Coffee,
  Croissant,
  Printer,
  Shirt,
  ShoppingBasket,
  Store,
  Tent,
  Truck,
  WifiOff,
  X,
} from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { PlayBadge } from "@/components/play-badge";
import { CheckList, Container, CtaBand, Eyebrow, FaqList, PhoneShot, SectionHeading, TrustChips } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { guidePath, guides, industryPath, navLabels, solutionPath, solutions } from "@/content";
import { generalFaqs } from "@/content/faqs";
import { featureGroups, featureList } from "@/content/features";
import { ldGraph, pageMetadata, softwareApplicationLd, webPageLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: siteConfig.defaultTitle,
  description: siteConfig.defaultDescription,
  path: "/",
  keywords: siteConfig.keywords,
  absoluteTitle: true,
});

const industryCards = [
  { slug: "retail-store-pos", icon: Store },
  { slug: "cafe-pos", icon: Coffee },
  { slug: "food-truck-pos", icon: Truck },
  { slug: "market-stall-pos", icon: Tent },
  { slug: "grocery-store-pos", icon: ShoppingBasket },
  { slug: "kirana-store-billing", icon: Store },
  { slug: "bakery-pos", icon: Croissant },
  { slug: "boutique-pos", icon: Shirt },
];

const gallery = [
  { file: "dashboard", alt: "ScanSell POS home screen showing today's sales, orders and items sold" },
  { file: "checkout", alt: "Checkout screen with quantities, discounts and a Complete sale button" },
  { file: "scanning", alt: "Scanning a product barcode with the phone camera" },
  { file: "inventory", alt: "Inventory list with stock levels and low-stock warnings" },
  { file: "reports", alt: "Sales report with totals, profit and a chart" },
  { file: "sales-history", alt: "Sales history with receipts and payment methods" },
  { file: "customers", alt: "Customer list with store credit balances" },
  { file: "offline-backup", alt: "Encrypted backup screen, working offline" },
];

const homeFaqs = generalFaqs.slice(0, 6);

export default function HomePage() {
  const deepDive = featureGroups.filter((g) => ["checkout", "inventory", "reports"].includes(g.id));

  return (
    <>
      <JsonLd
        data={ldGraph(
          softwareApplicationLd(featureList),
          webPageLd({ path: "/", title: siteConfig.defaultTitle, description: siteConfig.defaultDescription }),
        )}
      />

      {/* ---------- Hero ---------- */}
      <section className="hero-bg relative overflow-hidden" aria-labelledby="hero-title">
        <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden />
        <Container className="relative grid items-center gap-14 pb-20 pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:pb-28 lg:pt-20">
          <div>
            <Eyebrow>Free POS app for Android</Eyebrow>
            <h1
              id="hero-title"
              className="mt-6 text-[2.6rem] font-extrabold leading-[1.04] tracking-tight text-white text-balance sm:text-6xl lg:text-[4.25rem]"
            >
              Free POS &amp; inventory app <span className="text-gradient-sale">for small business.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl">
              ScanSell POS turns your Android phone into a complete point of sale. Scan barcodes, take payments, print
              receipts and track stock, all offline, with no sign-up and no monthly fee.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <PlayBadge placement="home_hero" size="lg" />
              <Link
                href="/features"
                className="group inline-flex h-16 items-center gap-2 rounded-xl border border-white/15 px-6 font-semibold text-white transition hover:border-scan/60 hover:bg-white/5"
              >
                Explore features
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </div>
            <div className="mt-8">
              <TrustChips />
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[420px] lg:max-w-[440px]">
            <PhoneShot
              src="/screenshots/phone-dashboard.webp"
              alt="ScanSell POS app home screen: today's sales, orders, items sold and Scan to sell"
              preload
            />
            {/* Floating detail cards (decorative). */}
            <div
              aria-hidden
              className="absolute -right-4 top-[3%] hidden items-center gap-3 rounded-2xl border border-white/10 bg-navy-900/85 px-4 py-3 shadow-2xl shadow-black/40 backdrop-blur-xl sm:flex lg:-right-14"
            >
              <span className="grid size-9 place-items-center rounded-xl bg-scan/15 text-scan">
                <CircleCheck className="size-5" />
              </span>
              <span>
                <span className="block text-xs text-slate-400">Sale complete</span>
                <span className="block font-bold text-white">$17.69 · Receipt printed</span>
              </span>
            </div>
            <div
              aria-hidden
              className="absolute -left-4 bottom-[1%] hidden items-center gap-3 rounded-2xl border border-white/10 bg-navy-900/85 px-4 py-3 shadow-2xl shadow-black/40 backdrop-blur-xl sm:flex lg:-left-14"
            >
              <span className="grid size-9 place-items-center rounded-xl bg-white/10 text-white">
                <WifiOff className="size-5" />
              </span>
              <span>
                <span className="block text-xs text-slate-400">No internet?</span>
                <span className="block font-bold text-white">Keep selling</span>
              </span>
            </div>
          </div>
        </Container>

        {/* Industry marquee */}
        <div className="relative border-t border-white/[0.07] bg-navy-950/60 py-5">
          <p className="sr-only">ScanSell POS is used as a point of sale by many kinds of small business:</p>
          <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
            <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
              {[0, 1].map((copy) => (
                <ul key={copy} className="flex shrink-0 gap-10" aria-hidden={copy === 1 ? true : undefined}>
                  {[
                    ["Retail stores", "/industries/retail-store-pos"],
                    ["Cafés", "/industries/cafe-pos"],
                    ["Food trucks", "/industries/food-truck-pos"],
                    ["Market stalls", "/industries/market-stall-pos"],
                    ["Grocery stores", "/industries/grocery-store-pos"],
                    ["Kirana stores", "/industries/kirana-store-billing"],
                    ["Bakeries", "/industries/bakery-pos"],
                    ["Boutiques", "/industries/boutique-pos"],
                    ["Pop-up shops", "/industries/market-stall-pos"],
                    ["Gift shops", "/industries/boutique-pos"],
                  ].map(([label, href]) => (
                    <li key={label} className="flex items-center gap-10">
                      <Link
                        href={href}
                        tabIndex={copy === 1 ? -1 : undefined}
                        className="whitespace-nowrap text-sm font-semibold uppercase tracking-[0.18em] text-slate-400 transition-colors hover:text-scan"
                      >
                        {label}
                      </Link>
                      <span className="size-1 rounded-full bg-scan/50" />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Feature bento ---------- */}
      <section className="bg-paper py-24 sm:py-28" aria-labelledby="features-title">
        <Container>
          <SectionHeading
            id="features-title"
            eyebrow="Everything in one app"
            title="A complete point of sale system, without the hardware bill"
            intro="Checkout, inventory, receipts, customers and reports. Everything a small shop needs to sell, in one free app on the phone you already own."
          />
          <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featureGroups.map((g, i) => (
              <li key={g.id} className={[0, 4, 6, 7].includes(i) ? "lg:col-span-2" : ""}>
                <Link
                  href={`/features#${g.id}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-ledger/25 hover:shadow-xl hover:shadow-ledger/5"
                >
                  <span className="absolute -right-10 -top-10 size-32 rounded-full bg-mint/60 opacity-0 blur-2xl transition-opacity group-hover:opacity-100" aria-hidden />
                  <span className="relative grid size-12 place-items-center rounded-2xl bg-linear-to-br from-ledger to-navy-800 text-white shadow-lg shadow-ledger/25">
                    <g.icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="relative mt-6 text-lg font-bold text-ink">{g.title}</h3>
                  <p className="relative mt-2 leading-relaxed text-slate-600">{g.summary}</p>
                  <span className="relative mt-auto flex items-center gap-1 pt-6 text-sm font-semibold text-ledger">
                    Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ---------- Deep dive (dark) ---------- */}
      <section className="hero-bg relative overflow-hidden py-24 sm:py-32" aria-labelledby="deep-title">
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" aria-hidden />
        <Container className="relative">
          <SectionHeading
            id="deep-title"
            tone="dark"
            eyebrow="Built for the counter"
            title={
              <>
                Sell faster. <span className="text-gradient-sale">Serve better.</span>
              </>
            }
            intro="Designed with shop owners for the moments that matter: the lunchtime rush, the delivery that just arrived and the cash count at closing time."
          />

          <dl className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 lg:grid-cols-4">
            {[
              ["$0", "subscription fees"],
              ["100%", "offline selling"],
              ["7", "app languages"],
              ["9", "countries set up"],
            ].map(([value, label]) => (
              <div key={label} className="bg-navy-950/80 px-6 py-7 text-center">
                <dt className="sr-only">{label}</dt>
                <dd>
                  <span className="text-gradient-scan block text-4xl font-extrabold tracking-tight">{value}</span>
                  <span className="mt-1 block text-sm text-slate-400">{label}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-24 space-y-28">
            {deepDive.map((g, i) => (
              <div key={g.id} className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <span className="grid size-12 place-items-center rounded-2xl bg-scan/10 text-scan ring-1 ring-scan/30">
                    <g.icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{g.title}</h3>
                  <p className="mt-4 text-lg text-slate-300">{g.summary}</p>
                  <div className="mt-8">
                    <CheckList items={g.items} tone="dark" />
                  </div>
                </div>
                <PhoneShot src={g.image} alt={g.imageAlt} className={`mx-auto w-full max-w-[400px] ${i % 2 === 1 ? "lg:order-1" : ""}`} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="bg-white py-24 sm:py-28" aria-labelledby="how-title">
        <Container>
          <SectionHeading
            id="how-title"
            eyebrow="How it works"
            title="From download to first sale in minutes"
            intro="No hardware to buy, no account to create, no setup call to book."
          />
          <ol className="mt-16 grid gap-6 lg:grid-cols-3">
            {[
              {
                title: "Download ScanSell POS",
                text: "Install the free app from Google Play on any Android phone or tablet.",
              },
              {
                title: "Set up your shop",
                text: "Pick your country and ScanSell sets the currency, tax system and payment methods. Add products by scanning, typing or importing a CSV or Google Sheet.",
              },
              {
                title: "Start selling",
                text: "Scan or tap items, take payment, print or share the receipt. Stock and reports update with every sale.",
              },
            ].map((s, i) => (
              <li key={s.title} className="relative rounded-3xl border border-slate-200 bg-paper p-8">
                <span className="text-gradient-sale text-6xl font-extrabold leading-none">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 text-xl font-bold text-ink">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ---------- Screenshot gallery ---------- */}
      <section className="overflow-hidden bg-paper py-24 sm:py-28" aria-labelledby="gallery-title">
        <Container>
          <SectionHeading
            id="gallery-title"
            eyebrow="Inside the app"
            title="See ScanSell POS in action"
            intro="Real screens from the Android app: checkout, scanning, stock, reports, customers and backups."
          />
        </Container>
        <ul className="mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-6 sm:px-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))] [scrollbar-width:thin]">
          {gallery.map((g) => (
            <li key={g.file} className="w-[230px] shrink-0 snap-center sm:w-[260px]">
              <Image
                src={`/screenshots/${g.file}.webp`}
                alt={g.alt}
                width={720}
                height={1280}
                sizes="260px"
                className="h-auto w-full rounded-[1.75rem] shadow-xl shadow-navy-900/20 ring-1 ring-black/5"
              />
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- No catch ---------- */}
      <section className="bg-white py-24 sm:py-28" aria-labelledby="free-title">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              id="free-title"
              align="left"
              eyebrow="Free POS software"
              title="A free POS app with no catch"
              intro="Most point of sale systems ask for a monthly fee, an account, special hardware and a steady internet connection. ScanSell POS asks for none of them."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/offline-pos" className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-ink transition hover:border-ledger hover:text-ledger">
                Offline POS →
              </Link>
              <Link href="/pos-app-for-android" className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-ink transition hover:border-ledger hover:text-ledger">
                POS app for Android →
              </Link>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-paper p-7">
              <h3 className="font-bold text-ink">You don’t need</h3>
              <ul className="mt-5 space-y-3">
                {["A monthly subscription", "An account or sign-up", "Internet at the counter", "A special POS terminal", "Ads in your till"].map((t) => (
                  <li key={t} className="flex gap-3 text-slate-600">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-rose-100 text-rose-600">
                      <X className="size-3.5" strokeWidth={3} aria-hidden />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-ledger/20 bg-mint/40 p-7">
              <h3 className="font-bold text-ink">You get</h3>
              <div className="mt-5">
                <CheckList
                  items={[
                    "Every feature, free",
                    "Your data on your device",
                    "Encrypted backups you keep",
                    "Bluetooth receipt printing",
                    "Tax-ready receipts and reports",
                  ]}
                />
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-3xl bg-navy-900 p-6 text-white sm:col-span-2">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-scan/15 text-scan">
                <Printer className="size-6" aria-hidden />
              </span>
              <p className="text-sm leading-relaxed text-slate-300">
                <strong className="text-white">Already have a receipt printer?</strong> ScanSell prints to 58 mm and 80 mm
                Bluetooth ESC/POS thermal printers. No printer? Share receipts as a PDF instead.{" "}
                <Link href="/receipt-printer-app" className="font-semibold text-scan hover:underline">
                  Printer guide
                </Link>
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------- Industries + solutions hub ---------- */}
      <section className="bg-paper py-24 sm:py-28" aria-labelledby="industries-title">
        <Container>
          <SectionHeading
            id="industries-title"
            eyebrow="For every kind of shop"
            title="The right POS system for your business"
            intro="Whether you sell coffee, groceries, clothes or cupcakes, ScanSell adapts to how you trade."
          />
          <ul className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
            {industryCards.map(({ slug, icon: Icon }) => (
              <li key={slug}>
                <Link
                  href={industryPath(slug)}
                  className="group flex h-full flex-col items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-ledger/30 hover:shadow-lg sm:p-6"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-mint text-ledger transition group-hover:bg-ledger group-hover:text-white">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="font-semibold text-ink">{navLabels[industryPath(slug)]}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-12 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-500">Popular solutions</h3>
            <ul className="mt-5 flex flex-wrap gap-3">
              {solutions.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={solutionPath(p.slug)}
                    className="inline-block rounded-full border border-slate-200 bg-paper px-4 py-2 text-sm font-medium text-ink transition hover:border-ledger hover:bg-mint/50 hover:text-ledger"
                  >
                    {navLabels[solutionPath(p.slug)] ?? p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ---------- Guides ---------- */}
      <section className="bg-white py-24 sm:py-28" aria-labelledby="guides-title">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              id="guides-title"
              align="left"
              eyebrow="Guides"
              title="Learn to run a smarter shop"
              intro="Practical how-tos on choosing a POS system, managing stock and printing receipts."
            />
            <Link href="/guides" className="group inline-flex items-center gap-1 font-semibold text-ledger">
              All guides <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {guides.slice(0, 3).map((g) => (
              <li key={g.slug}>
                <Link
                  href={guidePath(g.slug)}
                  className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-paper p-7 transition hover:-translate-y-1 hover:border-ledger/30 hover:bg-white hover:shadow-xl"
                >
                  <span className="text-xs font-semibold uppercase tracking-widest text-ledger">{g.readingMinutes} min read</span>
                  <h3 className="mt-3 text-xl font-bold leading-snug text-ink group-hover:text-ledger">{g.title}</h3>
                  <p className="mt-3 line-clamp-3 leading-relaxed text-slate-600">{g.excerpt}</p>
                  <span className="mt-auto flex items-center gap-1 pt-6 text-sm font-semibold text-ledger">
                    Read guide <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="bg-paper py-24 sm:py-28" aria-labelledby="faq-title">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              id="faq-title"
              align="left"
              eyebrow="FAQ"
              title="Questions about ScanSell POS"
              intro="Everything you need to know before you download."
            />
            <Link href="/faq" className="group mt-8 inline-flex items-center gap-1 font-semibold text-ledger">
              See all questions <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
          <FaqList faqs={homeFaqs} />
        </Container>
      </section>

      <CtaBand placement="home_footer_cta" />
    </>
  );
}
