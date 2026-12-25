import Link from "next/link";
import { getNavLinks } from "./nav-links";

export async function SiteFooter() {
  const navLinks = await getNavLinks();

  return (
    <footer className="band-inverse">
      <div className="shell section flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
        <div className="max-w-prose">
          <p className="type-heading">Atelier Store</p>
          <p className="type-body mt-3 text-ink-muted">
            Clothing and leather goods, made in small runs.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-col gap-1 md:flex-row md:gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="type-caption link inline-block py-3 whitespace-nowrap"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
