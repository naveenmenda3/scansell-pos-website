import { Bluetooth, Smartphone, WifiOff } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { PlayBadge } from "@/components/play-badge";
import { PlayQr } from "@/components/play-qr";
import { Container, CtaBand, Eyebrow, PhoneShot, SectionHeading, TrustChips } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { featureList } from "@/content/features";
import { breadcrumbLd, ldGraph, pageMetadata, softwareApplicationLd } from "@/lib/seo";

const title = "Download ScanSell POS Free for Android";
const description =
  "Download ScanSell POS free from Google Play: POS, billing and inventory app for Android phones and tablets. No sign-up, no subscription, works offline.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/download",
  keywords: ["download pos app", "scansell pos download", "free pos app download", "pos app for android download", "billing app download"],
});

export default function DownloadPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Download", path: "/download" },
  ];
  return (
    <>
      <JsonLd data={ldGraph(softwareApplicationLd(featureList), breadcrumbLd(crumbs))} />
      <section className="hero-bg relative overflow-hidden" aria-labelledby="page-title">
        <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden />
        <Container className="relative grid items-center gap-12 pb-20 pt-10 lg:grid-cols-[1.1fr_0.9fr] lg:pb-24 lg:pt-14">
          <div>
            <Breadcrumbs items={crumbs} />
            <div className="mt-8">
              <Eyebrow>Free download</Eyebrow>
            </div>
            <h1 id="page-title" className="mt-5 text-4xl font-extrabold leading-[1.06] tracking-tight text-white text-balance sm:text-5xl lg:text-6xl">
              Download ScanSell POS <span className="text-gradient-sale">free for Android</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl">
              Install ScanSell POS from Google Play on your Android phone or tablet and make your first sale in minutes.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-8">
              <PlayBadge placement="download_page" size="lg" />
              <div className="hidden items-center gap-4 lg:flex">
                <PlayQr size={112} className="p-0.5" />
                <p className="max-w-[10rem] text-sm text-slate-400">On a computer? Scan with your phone to install.</p>
              </div>
            </div>
            <div className="mt-8">
              <TrustChips />
            </div>
          </div>
          <PhoneShot
            src="/screenshots/phone-checkout.webp"
            alt="ScanSell POS checkout screen on an Android phone"
            preload
            className="mx-auto w-full max-w-[380px]"
            sizes="(min-width: 1024px) 380px, 90vw"
          />
        </Container>
      </section>

      <section className="bg-paper py-20 sm:py-24" aria-labelledby="needs-title">
        <Container>
          <SectionHeading id="needs-title" eyebrow="What you need" title="Everything you need is probably in your pocket" />
          <ul className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Smartphone,
                title: "An Android phone or tablet",
                text: "ScanSell POS is available on Google Play for Android. Use the phone you already have, or a tablet on the counter.",
              },
              {
                icon: WifiOff,
                title: "No internet required",
                text: "Sell, scan, print and check reports with no connection. Internet is only used for the optional Google sign-in and Google Sheets import.",
              },
              {
                icon: Bluetooth,
                title: "Optional hardware",
                text: "Add a 58 mm or 80 mm Bluetooth thermal receipt printer and a Bluetooth or USB barcode scanner when you are ready. Neither is required.",
              },
            ].map((c) => (
              <li key={c.title} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                <span className="grid size-12 place-items-center rounded-2xl bg-mint text-ledger">
                  <c.icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-bold text-ink">{c.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{c.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24" aria-labelledby="install-title">
        <Container className="max-w-4xl">
          <SectionHeading id="install-title" eyebrow="Install" title="How to install ScanSell POS" />
          <ol className="mt-12 space-y-4">
            {[
              "Tap the Get it on Google Play button on this page, or search for “ScanSell POS” in the Play Store.",
              "Tap Install. The app is free, with no in-app purchases and no ads.",
              "Open ScanSell POS, enter your shop name and choose your country. Currency, tax and payment methods are set for you.",
              "Add your first products by scanning their barcodes, typing them in or importing a CSV file or Google Sheet.",
              "Make your first sale. Pair a Bluetooth receipt printer whenever you like, or share receipts as PDF.",
            ].map((step, i) => (
              <li key={step} className="flex gap-5 rounded-2xl border border-slate-200 bg-paper p-6">
                <span className="text-gradient-sale text-3xl font-extrabold leading-none">{i + 1}</span>
                <span className="leading-relaxed text-slate-700">{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-slate-500">
            App languages: {siteConfig.languages.join(", ")}.
          </p>
        </Container>
      </section>

      <CtaBand placement="download_footer_cta" title="Ready when you are" />
    </>
  );
}
