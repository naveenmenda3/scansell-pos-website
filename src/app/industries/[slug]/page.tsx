import { notFound } from "next/navigation";
import { LandingTemplate } from "@/components/landing-template";
import { getIndustry, industries, industryPath, navLabels, phoneImageFor } from "@/content";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return industries.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const page = getIndustry(slug);
  if (!page) return {};
  return pageMetadata({
    title: page.title,
    description: page.description,
    path: industryPath(page.slug),
    keywords: page.keywords,
  });
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const page = getIndustry(slug);
  if (!page) notFound();
  const path = industryPath(page.slug);
  return (
    <LandingTemplate
      page={page}
      path={path}
      image={phoneImageFor(page.slug)}
      placement={`industry_${page.slug}`}
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Industries", path: "/industries" },
        { name: navLabels[path] ?? page.title, path },
      ]}
    />
  );
}
