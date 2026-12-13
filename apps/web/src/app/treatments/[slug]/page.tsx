import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Article from "@/components/seo/Article";
import { TREATMENTS } from "@/lib/content/treatments";
import { GUIDES } from "@/lib/content/guides";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => TREATMENTS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = TREATMENTS.find((p) => p.slug === slug);
  if (!page) return {};
  return { title: page.title, description: page.description, alternates: { canonical: `/treatments/${slug}` } };
}

export default async function TreatmentPage({ params }: Props) {
  const { slug } = await params;
  const page = TREATMENTS.find((p) => p.slug === slug);
  if (!page) notFound();
  return <Article page={page} parent={{ name: "Treatments", path: "/treatments" }} related={[...TREATMENTS.filter((t) => t.slug !== slug).slice(0, 3).map((t) => ({ slug: t.slug, href: `/treatments/${t.slug}`, name: t.name })), ...GUIDES.map((g) => ({ slug: g.slug, href: `/guides/${g.slug}`, name: g.name }))]} />;
}
