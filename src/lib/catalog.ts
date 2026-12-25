/* Catalog types and formatting. The data comes from src/db/queries.ts. */

import type { Photo } from "./photos";

export type Category = { slug: string; name: string };

export type Product = {
  id: string;
  name: string;
  detail: string;
  /** Whole US cents */
  price: number;
  /** Units on hand for the whole product, not per size. */
  stock: number;
  /** Category slug */
  category: string;
  /** Color family, used by the filter. `detail` has the exact shade. */
  color: string;
  /** Empty for one-size pieces such as bags. */
  sizes: string[];
  photo: Photo;
  /** Shot on pure white: shown whole instead of cropped to the frame. */
  cutout?: boolean;
};

export const productHref = (product: Product) => `/products/${product.id}`;

const price = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  trailingZeroDisplay: "stripIfInteger",
});
export const formatPrice = (cents: number) => price.format(cents / 100);
