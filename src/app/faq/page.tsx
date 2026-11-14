import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { Container, CtaBand, Eyebrow, FaqList, RelatedLinks } from "@/components/ui";
import { generalFaqs } from "@/content/faqs";
import { breadcrumbLd, faqLd, ldGraph, pageMetadata } from "@/lib/seo";

const title = "ScanSell POS FAQ: Free Offline POS App";
const description =
  "Answers about ScanSell POS: is it free, does it work offline, which printers and barcode scanners work, sales tax, VAT and GST, backups and languages.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/faq",
  keywords: ["scansell pos faq", "free pos app questions", "offline pos app", "pos app receipt printer"],
});

export default function FaqPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "FAQ", path: "/faq" },
  ];
  return (
    <>
      <JsonLd data={ldGraph(breadcrumbLd(crumbs), faqLd(generalFaqs))} />
      <section className="hero-bg relative overflow-hidden" aria-labelledby="page-title">
        <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden />
        <Container className="relative pb-16 pt-10 lg:pb-20 lg:pt-14">
          <Breadcrumbs items={crumbs} />
          <div className="mt-8 max-w-3xl">
            <Eyebrow>FAQ</Eyebrow>
            <h1 id="page-title" className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Frequently asked questions
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-300 sm:text-xl">
              Straight answers about the free ScanSell POS app: pricing, offline use, hardware, tax and your data.
            </p>
          </div>
        </Container>
      </section>
      <section className="bg-paper py-20 sm:py-24">
        <Container className="max-w-4xl">
          <FaqList faqs={generalFaqs} />
        </Container>
      </section>
      <RelatedLinks
        title="Learn more"
        paths={["/pos-system-for-small-business", "/offline-pos", "/receipt-printer-app", "/guides/how-to-choose-a-pos-system"]}
      />
      <CtaBand placement="faq_footer_cta" />
    </>
  );
}
