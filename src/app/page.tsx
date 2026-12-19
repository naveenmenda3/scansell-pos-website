import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { PlayBadge } from "@/components/play-badge";
import { Container, CtaBand, FaqList, PhoneShot, ReceiptSlip, SectionHeading, TrustChips } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { countries, countryPath, guidePath, guides, industries, industryPath, navLabels, solutionPath, solutions } from "@/content";
import { generalFaqs } from "@/content/faqs";
import { featureList } from "@/content/features";
import { faqLd, ldGraph, pageMetadata, softwareApplicationLd, webPageLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: siteConfig.defaultTitle,
  description: siteConfig.defaultDescription,
  path: "/",
  keywords: siteConfig.keywords,
  absoluteTitle: true,
});

const homeFaqs = generalFaqs.slice(0, 7);

const gallery = [
  { file: "home", alt: "ScanSell POS home screen with today's sales, orders and average sale" },
  { file: "scan", alt: "Scanning a product barcode with the phone camera and building a cart" },
  { file: "paid", alt: "Sale complete screen showing payment received and change" },
  { file: "products", alt: "Product list with prices and stock levels" },
  { file: "low-stock", alt: "Low-stock list showing products to reorder" },
  { file: "customers", alt: "Customer list with store credit balances" },
  { file: "debts", alt: "Open and overdue customer debts" },
  { file: "close-day", alt: "End-of-day cash count screen" },
];

const rows = [
  {
    tag: "01 BARCODE SCANNER",
    title: "Scan with the camera. The cart builds itself.",
    text: "Point the phone at a barcode and the item is in the cart. Keep scanning to ring up the whole basket, or connect a Bluetooth or USB barcode scanner. No barcode on the item? Quick Sale takes the price and moves on.",
    points: ["Phone-camera barcode and QR scanner", "Bluetooth and USB scanners work too", "Quick Sale for loose items", "Park a sale and come back to it"],
    img: "/screens/scan.webp",
    alt: "ScanSell POS scanning a barcode and showing the cart with a Charge button",
    bg: "bg-hi",
    dark: false,
  },
  {
    tag: "02 CHECKOUT",
    title: "Take the money. The change is counted for you.",
    text: "Cash, card, bank transfer, store credit or a split of several. ScanSell records how each sale was paid and works out the change, while card payments go through your own card terminal.",
    points: ["Item and order discounts, tips", "Split payments and part-paid sales", "Sales tax, VAT or GST set for your country", "Print or share a receipt in one tap"],
    img: "/screens/paid.webp",
    alt: "ScanSell POS sale complete screen with the payment and change shown",
    bg: "bg-ink",
    dark: true,
  },
  {
    tag: "03 STOCK",
    title: "Know what is running low before it runs out.",
    text: "Every sale takes items out of stock. Low-stock alerts show on the home screen, so the reorder list is never a surprise. Receive deliveries, run a stocktake and see every movement of an item.",
    points: ["Live stock levels and low-stock alerts", "Photos, SKUs and several barcodes per product", "Receive stock and stocktake", "Full stock movement history"],
    img: "/screens/low-stock.webp",
    alt: "ScanSell POS low-stock screen listing products that need reordering",
    bg: "bg-white",
    dark: false,
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={ldGraph(
          webPageLd({ path: "/", title: siteConfig.defaultTitle, description: siteConfig.defaultDescription }),
          softwareApplicationLd(featureList),
          faqLd(homeFaqs),
        )}
      />

      {/* Hero */}
      <section className="dots-yellow relative overflow-hidden border-b-2 border-ink bg-hi" aria-labelledby="home-title">
        <Container className="grid items-center gap-12 pb-20 pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:pb-24 lg:pt-16">
          <div>
            <span className="tag inline-flex items-center gap-2 rounded-md border-2 border-ink bg-ink px-2.5 py-1 text-hi">
              <span className="size-2 rounded-full bg-hi" aria-hidden /> Android · Free to start · Works offline
            </span>
            <h1 id="home-title" className="mt-6 text-5xl font-extrabold leading-[1.02] tracking-tight text-ink text-balance sm:text-6xl lg:text-[4.4rem]">
              The <span className="mark-ink">free POS app</span> for small shops, with a barcode scanner built in.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/85 sm:text-xl">
              Scan barcodes with your phone, take payments, print receipts, track stock and close the day. A free point of sale system for your cafe, stall, boutique or corner shop. No sign-up. No ads. No internet needed.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <PlayBadge placement="home_hero" size="lg" />
              <Link href="/features" className="btn btn-line group h-16 bg-white px-6">
                See every feature <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </div>
            <div className="mt-8">
              <TrustChips />
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[330px]">
            <PhoneShot
              src="/screens/scan.webp"
              alt="ScanSell POS scanning a barcode with the phone camera"
              preload
              tilt={-3}
              sizes="(min-width: 1024px) 330px, 75vw"
              className="[&>div]:shadow-[10px_10px_0_var(--color-ink)]"
            />
            <ReceiptSlip className="absolute -bottom-6 -right-10 hidden rotate-6 sm:block lg:-right-16" />
            <span className="tag absolute -left-4 top-10 hidden -rotate-6 rounded-md border-2 border-ink bg-white px-3 py-2 shadow-[4px_4px_0_var(--color-ink)] sm:block">
              Beep. Added.
            </span>
          </div>
        </Container>
      </section>

      {/* Shop-type marquee */}
      <section aria-label="Shop types" className="on-ink overflow-hidden border-b-2 border-ink bg-ink py-4 text-white">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[0, 1].map((k) => (
            <ul key={k} className="flex gap-10" aria-hidden={k === 1}>
              {industries.map((p) => (
                <li key={p.slug}>
                  <Link href={industryPath(p.slug)} tabIndex={k === 1 ? -1 : 0} className="tag text-white/85 transition-colors hover:text-hi">
                    <span className="mr-10 text-hi" aria-hidden>
                      ▮▯▮
                    </span>
                    {navLabels[industryPath(p.slug)]}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* Feature rows */}
      {rows.map((r, i) => (
        <section key={r.tag} className={`${r.bg} ${r.dark ? "on-ink dots-ink text-white" : "text-ink"} border-b-2 border-ink py-20 sm:py-28`}>
          <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
            <div className={i % 2 === 1 ? "lg:order-2" : ""}>
              <span className={`tag inline-block rounded-md border-2 px-2.5 py-1 ${r.dark ? "border-hi bg-hi text-ink" : "border-ink bg-ink text-hi"}`}>{r.tag}</span>
              <h2 className="mt-5 text-3xl font-extrabold leading-[1.08] tracking-tight text-balance sm:text-5xl">{r.title}</h2>
              <p className={`mt-5 text-lg leading-relaxed ${r.dark ? "text-white/75" : "text-ink/80"}`}>{r.text}</p>
              <ul className="mt-7 space-y-3">
                {r.points.map((pt) => (
                  <li key={pt} className="flex gap-3 font-semibold">
                    <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${r.dark ? "bg-hi text-ink" : "bg-ink text-hi"}`}>
                      <Check className="size-3.5" strokeWidth={3.5} aria-hidden />
                    </span>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
            <PhoneShot
              src={r.img}
              alt={r.alt}
              tilt={i % 2 === 0 ? 2 : -2}
              className={`mx-auto w-full max-w-[300px] ${i % 2 === 1 ? "lg:order-1" : ""} ${r.bg === "bg-hi" ? "[&>div]:shadow-[10px_10px_0_var(--color-ink)]" : ""}`}
              sizes="(min-width: 1024px) 300px, 70vw"
            />
          </Container>
        </section>
      ))}

      {/* Receipt */}
      <section className="dots-yellow border-b-2 border-ink bg-hi py-20 sm:py-28" aria-labelledby="receipt-title">
        <Container className="grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div className="mx-auto w-full max-w-[300px] rotate-[-3deg]">
            <div className="slip border-x-2 border-t-2 border-ink p-3 pb-8 shadow-[8px_8px_0_var(--color-ink)]">
              <Image
                src="/screens/receipt-print.webp"
                alt="A real 80 mm thermal receipt printed by ScanSell POS"
                width={576}
                height={704}
                sizes="300px"
                className="h-auto w-full"
              />
            </div>
          </div>
          <div>
            <span className="tag inline-block rounded-md border-2 border-ink bg-ink px-2.5 py-1 text-hi">04 RECEIPTS</span>
            <h2 id="receipt-title" className="mt-5 text-3xl font-extrabold leading-[1.08] tracking-tight text-balance sm:text-5xl">
              Print it on a <span className="mark-ink">58 or 80 mm</span> Bluetooth printer. Or send a PDF.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/85">
              Pair any ESC/POS thermal receipt printer from your phone&apos;s Bluetooth settings, or share the receipt by email, WhatsApp or any messaging app. Your tax number goes on every receipt.
            </p>
            <Link href="/receipt-printer-app" className="btn btn-ink mt-8">
              Receipt printing, explained <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </Container>
      </section>

      {/* Gallery */}
      <section className="overflow-hidden border-b-2 border-ink bg-panel py-20 sm:py-24" aria-labelledby="gallery-title">
        <Container>
          <SectionHeading
            id="gallery-title"
            eyebrow="Inside the app"
            title={
              <>
                Real screens. <span className="mark">No mock-ups.</span>
              </>
            }
            intro="Customers, debts, low stock, closing the day. Everything a counter needs, in an app that opens fast."
          />
        </Container>
        <ul className="mt-14 flex snap-x gap-6 overflow-x-auto px-4 pb-8 sm:px-6 lg:justify-center lg:px-8">
          {gallery.map((g, i) => (
            <li key={g.file} className="w-[200px] shrink-0 snap-center sm:w-[220px]">
              <PhoneShot
                src={`/screens/${g.file}.webp`}
                alt={g.alt}
                tilt={i % 2 === 0 ? -1.5 : 1.5}
                sizes="220px"
                className="[&>div]:shadow-[6px_6px_0_var(--color-hi)]"
              />
            </li>
          ))}
        </ul>
      </section>

      {/* Honest limits */}
      <section className="bg-white py-20 sm:py-28" aria-labelledby="catch-title">
        <Container>
          <SectionHeading
            id="catch-title"
            eyebrow="The honest bit"
            title={
              <>
                What is free, what is Pro, and what it <span className="mark">doesn&apos;t do</span>
              </>
            }
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            <div className="rounded-3xl border-2 border-ink bg-hi p-8 shadow-[6px_6px_0_var(--color-ink)]">
              <p className="tag">Free, no time limit</p>
              <ul className="mt-5 space-y-3 font-semibold">
                {["Scan, sell and take payments", "Stock levels and low-stock alerts", "Customers and store credit", "Receipts, printing and PDF sharing", "Works offline, no ads"].map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <Check className="mt-1 size-4 shrink-0" strokeWidth={3.5} aria-hidden /> {t}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-ink/75">Free plan limits: 100 products, 20 photos, 1 parked sale.</p>
            </div>
            <div className="on-ink rounded-3xl border-2 border-ink bg-ink p-8 text-white shadow-[6px_6px_0_var(--color-hi)]">
              <p className="tag text-hi">Optional ScanSell Pro</p>
              <ul className="mt-5 space-y-3 font-semibold">
                {["Full reports, profit and exports", "End-of-day closing and Z reports", "Product import from CSV or Google Sheets", "Encrypted backups you keep", "Barcode labels, price tags and receipt branding"].map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <Check className="mt-1 size-4 shrink-0 text-hi" strokeWidth={3.5} aria-hidden /> {t}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-white/65">Bought in the app. Price is shown by Google Play for your country.</p>
            </div>
            <div className="rounded-3xl border-2 border-ink bg-white p-8 shadow-[6px_6px_0_var(--color-ink)]">
              <p className="tag text-ink/60">Not built (yet)</p>
              <ul className="mt-5 space-y-3 font-semibold text-ink-3">
                {["Card processing (use your own terminal)", "Syncing several phones or tills", "iPhone or web versions", "Certified fiscal registers (TSE, NF525)"].map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <X className="mt-1 size-4 shrink-0" strokeWidth={3.5} aria-hidden /> {t}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-muted">We would rather you know before you download.</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Find your page */}
      <section className="border-y-2 border-ink bg-panel py-20 sm:py-24" aria-labelledby="find-title">
        <Container>
          <SectionHeading
            id="find-title"
            eyebrow="Find your setup"
            title={
              <>
                A free POS for <span className="mark">your kind of shop</span> and your country
              </>
            }
          />
          <div className="mt-14 grid gap-10 lg:grid-cols-3">
            {[
              { title: "Shop types", links: industries.map((p) => ({ href: industryPath(p.slug), label: navLabels[industryPath(p.slug)] ?? p.title })), all: "/industries" },
              { title: "Countries", links: countries.map((p) => ({ href: countryPath(p.slug), label: navLabels[countryPath(p.slug)] ?? p.title })), all: "/countries" },
              { title: "Solutions", links: solutions.map((p) => ({ href: solutionPath(p.slug), label: navLabels[solutionPath(p.slug)] ?? p.title })), all: "/features" },
            ].map((col) => (
              <div key={col.title}>
                <h3 className="tag text-ink/60">{col.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="inline-block rounded-full border-2 border-ink bg-white px-3.5 py-1.5 text-sm font-bold transition hover:bg-hi">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={col.all} className="tag mt-5 inline-flex items-center gap-1 text-ink">
                  See all <ArrowRight className="size-3.5" aria-hidden />
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Guides */}
      <section className="bg-white py-20 sm:py-24" aria-labelledby="guides-title">
        <Container>
          <SectionHeading id="guides-title" eyebrow="Guides" title={<>Practical reading for <span className="mark">shop owners</span></>} />
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {guides.slice(0, 6).map((g) => (
              <li key={g.slug}>
                <Link
                  href={guidePath(g.slug)}
                  className="group flex h-full flex-col rounded-2xl border-2 border-ink bg-white p-6 transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-wash hover:shadow-[5px_5px_0_var(--color-ink)]"
                >
                  <span className="tag text-ink/60">{g.readingMinutes} min read</span>
                  <span className="mt-3 text-lg font-extrabold leading-snug">{g.h1}</span>
                  <span className="tag mt-auto flex items-center gap-1 pt-5">
                    Read <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* FAQ */}
      <section className="border-t-2 border-ink bg-panel py-20 sm:py-24" aria-labelledby="faq-title">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading id="faq-title" align="left" eyebrow="FAQ" title="Questions shop owners ask" />
            <Link href="/faq" className="btn btn-line mt-8 bg-white">
              All questions <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <FaqList faqs={homeFaqs} />
        </Container>
      </section>

      <CtaBand placement="home_footer_cta" />
    </>
  );
}
