import { notFound } from "next/navigation";
import { LandingTemplate } from "@/components/landing-template";
import { getSolution, navLabels, phoneImageFor, solutionPath, solutions } from "@/content";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return solutions.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const page = getSolution(slug);
  if (!page) return {};
  return pageMetadata({
    title: page.title,
    description: page.description,
    path: solutionPath(page.slug),
    keywords: page.keywords,
  });
}

export default async function SolutionPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const page = getSolution(slug);
  if (!page) notFound();
  const path = solutionPath(page.slug);
  return (
    <LandingTemplate
      page={page}
      path={path}
      image={phoneImageFor(page.slug)}
      placement={`solution_${page.slug}`}
      crumbs={[
        { name: "Home", path: "/" },
        { name: navLabels[path] ?? page.title, path },
      ]}
    />
  );
}
