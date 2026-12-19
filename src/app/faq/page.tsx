import { JsonLd } from "@/components/json-ld";
import { Container, CtaBand, FaqList, PageHero, RelatedLinks } from "@/components/ui";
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
      <PageHero
        crumbs={crumbs}
        eyebrow="FAQ"
        title="Frequently asked questions"
        intro="Straight answers about the free ScanSell POS app: pricing, offline use, hardware, tax and your data."
      />
      <section className="bg-panel py-20 sm:py-24">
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
