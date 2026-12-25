import Link from "next/link";
import { getShopLinks, type NavLink } from "./nav-links";
import { SiteMenu } from "./site-menu";

/** Set `overlay` to float it, transparent, over a dark hero in a positioned parent. */
export async function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const shopLinks = await getShopLinks();

  return (
    <header
      className={`header-bar ${overlay ? "tone-inverse absolute inset-x-0 top-0 z-10" : "border-b"}`}
    >
      <NavList links={shopLinks.slice(0, 2)} label="Clothing" />
      <Link href="/" className="text-heading font-medium tracking-caps uppercase">
        Atelier Store
      </Link>
      <div>
        <NavList links={shopLinks.slice(2)} label="Accessories" />
        <div className="lg:hidden">
          <SiteMenu />
        </div>
      </div>
    </header>
  );
}

function NavList({ links, label }: { links: NavLink[]; label: string }) {
  return (
    <nav aria-label={label} className="max-lg:hidden">
      <ul className="flex gap-8">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="type-caption link-quiet block py-3">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
