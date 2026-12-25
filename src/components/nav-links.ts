import { getCategories } from "@/db/queries";

export type NavLink = { href: string; label: string };

export async function getShopLinks(): Promise<NavLink[]> {
  const categories = await getCategories();
  return categories.map(({ slug, name }) => ({ href: `/shop/${slug}`, label: name }));
}

export async function getNavLinks(): Promise<NavLink[]> {
  return [
    { href: "/shop", label: "Shop all" },
    ...(await getShopLinks()),
    { href: "/#atelier", label: "The atelier" },
  ];
}
