import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductListing } from "@/components/product-listing";
import { getCategories } from "@/db/queries";

type Props = PageProps<"/shop/[category]">;

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map(({ slug }) => ({ category: slug }));
}

async function findCategory(params: Props["params"]) {
  const { category } = await params;
  const categories = await getCategories();
  return categories.find(({ slug }) => slug === category) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await findCategory(params);
  return { title: `${name} | Atelier Store` };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await findCategory(params);
  return <ProductListing category={slug} searchParams={searchParams} />;
}
