import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Article from "@/components/seo/Article";
import { GUIDES } from "@/lib/content/guides";


type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => GUIDES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = GUIDES.find((p) => p.slug === slug);
  if (!page) return {};
  return { title: page.title, description: page.description, alternates: { canonical: `/guides/${slug}` } };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const page = GUIDES.find((p) => p.slug === slug);
  if (!page) notFound();
  return <Article page={page} parent={{ name: "Guides", path: "/guides" }} related={[...GUIDES.filter((g) => g.slug !== slug).map((g) => ({ slug: g.slug, href: `/guides/${g.slug}`, name: g.name })), { slug: "brand", href: "/treatments", name: "All treatments" }]} />;
}
