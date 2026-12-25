import { getProducts } from "@/db/queries";

import type { Product } from "./catalog";

export const sorts = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
] as const;

export type Sort = (typeof sorts)[number]["value"];
export type ListingQuery = { color: string[]; size: string[]; sort: Sort };

type SearchParams = Record<string, string | string[] | undefined>;

/** Everything in a category, plus the filter options that apply to it. */
export async function getListing(category?: string) {
  const items = await getProducts(category);

  return {
    items,
    colors: [...new Set(items.map((item) => item.color))].sort(),
    // Clothing and shoe sizes don't mix, so sizes only appear inside a category.
    sizes: category ? sortSizes([...new Set(items.flatMap((item) => item.sizes))]) : [],
  };
}

export type Listing = Awaited<ReturnType<typeof getListing>>;

/** Reads filters from the URL. Values the listing doesn't offer are dropped. */
export function parseQuery(params: SearchParams, listing: Listing): ListingQuery {
  const read = (key: string, allowed: string[]) => {
    const values = [params[key] ?? []].flat();
    return allowed.filter((value) => values.includes(value));
  };

  return {
    color: read("color", listing.colors),
    size: read("size", listing.sizes),
    sort: sorts.find((sort) => sort.value === params.sort)?.value ?? "newest",
  };
}

export function applyQuery(items: Product[], { color, size, sort }: ListingQuery) {
  const matches = items.filter(
    (item) =>
      (!color.length || color.includes(item.color)) &&
      (!size.length || item.sizes.some((value) => size.includes(value))),
  );

  if (sort === "price-asc") return matches.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") return matches.sort((a, b) => b.price - a.price);
  return matches;
}

export function listingHref(path: string, { color, size, sort }: ListingQuery) {
  const params = new URLSearchParams();
  color.forEach((value) => params.append("color", value));
  size.forEach((value) => params.append("size", value));
  if (sort !== "newest") params.set("sort", sort);
  return params.size ? `${path}?${params}` : path;
}

const letterSizes = ["XS", "S", "M", "L", "XL"];

function sortSizes(sizes: string[]) {
  return sizes.sort((a, b) =>
    letterSizes.includes(a)
      ? letterSizes.indexOf(a) - letterSizes.indexOf(b)
      : Number(a) - Number(b),
  );
}
