import Link from "next/link";
import { Suspense } from "react";
import { getCategories } from "@/db/queries";
import {
  applyQuery,
  getListing,
  listingHref,
  parseQuery,
  type ListingQuery,
} from "@/lib/listing";
import { FilterPanel } from "./filter-panel";
import { ProductCard } from "./product-card";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const pathFor = (category?: string) => (category ? `/shop/${category}` : "/shop");

/** The listing page. Everything but the results is prerendered. */
export async function ProductListing({
  category,
  searchParams,
}: {
  category?: string;
  searchParams: SearchParams;
}) {
  const categories = await getCategories();
  const tabs = [{ slug: undefined, name: "All" }, ...categories];
  const title = categories.find(({ slug }) => slug === category)?.name ?? "Shop all";

  return (
    <>
      <SiteHeader />
      <main>
        <h1 className="type-heading px-gutter pt-12 pb-6 text-center lg:pt-16">{title}</h1>
        <nav aria-label="Categories" className="overflow-x-auto">
          <ul className="mx-auto flex w-max gap-6 px-gutter md:gap-10">
            {tabs.map((tab) => (
              <li key={tab.name}>
                <Link
                  href={pathFor(tab.slug)}
                  aria-current={tab.slug === category ? "page" : undefined}
                  className="type-caption link-quiet block py-3 aria-[current=page]:decoration-current"
                >
                  {tab.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Suspense fallback={<ResultsFallback />}>
          <Results category={category} searchParams={searchParams} />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}

async function Results({
  category,
  searchParams,
}: {
  category?: string;
  searchParams: SearchParams;
}) {
  const path = pathFor(category);
  const listing = await getListing(category);
  const query = parseQuery(await searchParams, listing);
  const items = applyQuery(listing.items, query);

  return (
    <>
      <div className="sticky top-0 z-10 mt-6 border-y bg-canvas">
        <div className="flex min-h-12 items-center justify-between px-4">
          <p role="status" className="type-caption text-ink-muted">
            {items.length} {items.length === 1 ? "item" : "items"}
          </p>
          <FilterPanel path={path} listing={listing} query={query} />
        </div>
      </div>

      <ActiveFilters path={path} query={query} />

      {items.length > 0 ? (
        <ul className="grid-products px-4 pt-4 pb-section">
          {items.map((product, index) => (
            <li key={product.id}>
              <ProductCard
                product={product}
                headingLevel="h2"
                sizes="(min-width: 64rem) 25vw, (min-width: 48rem) 33vw, 50vw"
                eager={index < 4}
              />
            </li>
          ))}
        </ul>
      ) : (
        <div className="section px-gutter text-center">
          <p className="type-body">Nothing matches every filter you picked.</p>
          <Link href={path} className="btn btn-secondary mt-6">
            Clear filters
          </Link>
        </div>
      )}
    </>
  );
}

function ActiveFilters({ path, query }: { path: string; query: ListingQuery }) {
  const active = [
    ...query.color.map((value) => ({ key: "color" as const, value })),
    ...query.size.map((value) => ({ key: "size" as const, value })),
  ];
  if (!active.length) return null;

  return (
    <ul aria-label="Active filters" className="flex flex-wrap gap-x-6 px-4 pt-2">
      {active.map(({ key, value }) => (
        <li key={`${key}-${value}`}>
          <Link
            href={listingHref(path, {
              ...query,
              [key]: query[key].filter((other) => other !== value),
            })}
            scroll={false}
            aria-label={`Remove filter: ${value}`}
            className="type-caption link-quiet inline-flex min-h-11 items-center gap-2"
          >
            {value}
            <span aria-hidden="true">×</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ResultsFallback() {
  return (
    <div aria-hidden="true">
      <div className="mt-6 h-12.5 border-y" />
      <div className="grid-products px-4 pt-4 pb-section">
        {Array.from({ length: 8 }, (_, index) => (
          <div key={index} className="media aspect-product" />
        ))}
      </div>
    </div>
  );
}
