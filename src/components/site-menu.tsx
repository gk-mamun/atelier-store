import Link from "next/link";
import { getNavLinks } from "./nav-links";
import { Panel } from "./panel";

/** Navigation for small screens. */
export async function SiteMenu() {
  const navLinks = await getNavLinks();

  return (
    <Panel trigger="Menu" title="Menu">
      <nav aria-label="Main">
        <ul>
          {navLinks.map((link) => (
            <li key={link.href} className="border-b">
              <Link href={link.href} className="type-heading block py-5">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </Panel>
  );
}
