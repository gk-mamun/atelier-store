import { asc, desc, eq, inArray } from "drizzle-orm";
import { cacheLife } from "next/cache";

import type { Category, Product } from "@/lib/catalog";

import { db } from "./index";
import { categories, products } from "./schema";

function toProduct(row: typeof products.$inferSelect): Product {
  return {
    id: row.id,
    name: row.name,
    detail: row.detail,
    price: row.priceCents,
    stock: row.stock,
    category: row.categorySlug,
    color: row.color,
    sizes: row.sizes,
    photo: { src: row.imageUrl, alt: row.imageAlt },
    cutout: row.imageCutout,
  };
}

/** In menu order. */
export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife("minutes");

  return db
    .select({ slug: categories.slug, name: categories.name })
    .from(categories)
    .orderBy(asc(categories.position), asc(categories.slug));
}

/** Newest first, optionally limited to one category. */
export async function getProducts(category?: string): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");

  const rows = await db
    .select()
    .from(products)
    .where(category ? eq(products.categorySlug, category) : undefined)
    .orderBy(desc(products.createdAt), asc(products.id));
  return rows.map(toProduct);
}

export async function getProduct(id: string): Promise<Product | null> {
  "use cache";
  cacheLife("minutes");

  const [row] = await db.select().from(products).where(eq(products.id, id)).limit(1);
  return row ? toProduct(row) : null;
}

/** In the order given. Unknown ids are skipped. */
export async function getProductsByIds(ids: string[]): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");

  const rows = await db.select().from(products).where(inArray(products.id, ids));
  const byId = new Map(rows.map((row) => [row.id, toProduct(row)]));
  return ids.flatMap((id) => byId.get(id) ?? []);
}
