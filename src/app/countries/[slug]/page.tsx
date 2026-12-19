import { notFound } from "next/navigation";
import { LandingTemplate } from "@/components/landing-template";
import { countries, countryPath, getCountry, navLabels, screenFor } from "@/content";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return countries.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/countries/[slug]">) {
  const { slug } = await params;
  const page = getCountry(slug);
  if (!page) return {};
  return pageMetadata({
    title: page.title,
    description: page.description,
    path: countryPath(page.slug),
    keywords: page.keywords,
  });
}

export default async function CountryPage({ params }: PageProps<"/countries/[slug]">) {
  const { slug } = await params;
  const page = getCountry(slug);
  if (!page) notFound();
  const path = countryPath(page.slug);
  return (
    <LandingTemplate
      page={page}
      path={path}
      image={screenFor(page.slug)}
      placement={`country_${page.slug}`}
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Countries", path: "/countries" },
        { name: navLabels[path] ?? page.title, path },
      ]}
    />
  );
}
