import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  index,
  integer,
  pgTable,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export const categories = pgTable("categories", {
  /** Used in the URL: /shop/[slug] */
  slug: text("slug").primaryKey(),
  name: text("name").notNull(),
  /** Menu order, lowest first. */
  position: integer("position").notNull(),
});

export const products = pgTable(
  "products",
  {
    /** Used in the URL: /products/[id] */
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    detail: text("detail").notNull(),
    /** Color family, used by the filter. `detail` has the exact shade. */
    color: text("color").notNull(),
    categorySlug: text("category_slug")
      .notNull()
      .references(() => categories.slug, { onDelete: "restrict" }),
    /** Whole US cents. */
    priceCents: integer("price_cents").notNull(),
    /** Units on hand for the whole product, not per size. */
    stock: integer("stock").notNull().default(0),
    /** Empty for one-size pieces such as bags. */
    sizes: text("sizes")
      .array()
      .notNull()
      .default(sql`'{}'::text[]`),
    imageUrl: text("image_url").notNull(),
    imageAlt: text("image_alt").notNull(),
    /** Shot on pure white: shown whole instead of cropped to the frame. */
    imageCutout: boolean("image_cutout").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("products_category_slug_idx").on(table.categorySlug),
    check("products_price_cents_not_negative", sql`${table.priceCents} >= 0`),
    check("products_stock_not_negative", sql`${table.stock} >= 0`),
  ],
);
