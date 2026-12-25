import Form from "next/form";
import Link from "next/link";
import type { ReactNode } from "react";
import { listingHref, sorts, type Listing, type ListingQuery } from "@/lib/listing";
import { Panel } from "./panel";

/** A plain GET form, so the filters live in the URL and need no client state. */
export function FilterPanel({
  path,
  listing,
  query,
}: {
  path: string;
  listing: Listing;
  query: ListingQuery;
}) {
  const active = query.color.length + query.size.length;

  return (
    <Panel trigger={`Filter and sort${active ? ` (${active})` : ""}`} title="Filter and sort">
      {/* The key resets the inputs when filters change outside the form. */}
      <Form key={listingHref(path, query)} action={path}>
        <Group legend="Sort by">
          {sorts.map((sort) => (
            <Choice
              key={sort.value}
              type="radio"
              name="sort"
              value={sort.value}
              label={sort.label}
              checked={query.sort === sort.value}
            />
          ))}
        </Group>

        <Group legend="Color" columns>
          {listing.colors.map((color) => (
            <Choice
              key={color}
              type="checkbox"
              name="color"
              value={color}
              label={color}
              checked={query.color.includes(color)}
            />
          ))}
        </Group>

        {listing.sizes.length > 0 && (
          <Group legend="Size" columns>
            {listing.sizes.map((size) => (
              <Choice
                key={size}
                type="checkbox"
                name="size"
                value={size}
                label={size}
                checked={query.size.includes(size)}
              />
            ))}
          </Group>
        )}

        <div className="sticky bottom-0 flex items-center gap-6 bg-canvas py-6">
          <button type="submit" className="btn btn-primary flex-1">
            Show results
          </button>
          <Link href={path} className="type-caption link py-3">
            Clear all
          </Link>
        </div>
      </Form>
    </Panel>
  );
}

function Group({
  legend,
  columns = false,
  children,
}: {
  legend: string;
  columns?: boolean;
  children: ReactNode;
}) {
  return (
    <fieldset className="border-b py-6">
      <legend className="type-label float-left mb-3 w-full">{legend}</legend>
      <div className={`clear-both grid ${columns ? "grid-cols-2 gap-x-6" : ""}`}>{children}</div>
    </fieldset>
  );
}

function Choice({
  type,
  name,
  value,
  label,
  checked,
}: {
  type: "radio" | "checkbox";
  name: string;
  value: string;
  label: string;
  checked: boolean;
}) {
  return (
    <label className="type-body flex min-h-11 cursor-pointer items-center gap-3">
      <input
        type={type}
        name={name}
        value={value}
        defaultChecked={checked}
        className="size-4 accent-ink"
      />
      {label}
    </label>
  );
}
