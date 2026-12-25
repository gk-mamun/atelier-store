import type { Metadata } from "next";
import { ProductListing } from "@/components/product-listing";

export const metadata: Metadata = { title: "Shop all | Atelier Store" };

export default function ShopPage({ searchParams }: PageProps<"/shop">) {
  return <ProductListing searchParams={searchParams} />;
}
