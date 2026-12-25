/* Fills an empty catalog. Safe to rerun: existing rows are left as they are. */

import { config } from "dotenv";
import { drizzle } from "drizzle-orm/neon-http";

import { categories, products } from "./schema";
import { seedCategories, seedProducts } from "./seed-data";

config({ path: [".env.local", ".env"], quiet: true });

const DAY = 24 * 60 * 60 * 1000;
const newest = Date.UTC(2026, 11, 1);

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set.");
  const db = drizzle(url);

  const addedCategories = await db
    .insert(categories)
    .values(seedCategories.map((category, position) => ({ ...category, position })))
    .onConflictDoNothing()
    .returning({ slug: categories.slug });

  const addedProducts = await db
    .insert(products)
    .values(
      seedProducts.map(({ category, photo, cutout, ...product }, index) => ({
        ...product,
        categorySlug: category,
        imageUrl: photo.src,
        imageAlt: photo.alt,
        imageCutout: cutout ?? false,
        // One day apart, so "Newest" keeps the order of the list.
        createdAt: new Date(newest - index * DAY),
      })),
    )
    .onConflictDoNothing()
    .returning({ id: products.id });

  console.log(`Added ${addedCategories.length} categories and ${addedProducts.length} products.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
