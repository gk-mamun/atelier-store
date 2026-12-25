import Link from "next/link";

/** Section title on the left, one link on the right, on a shared baseline. */
export function SectionHeader({
  id,
  title,
  link,
}: {
  id: string;
  title: string;
  link: { href: string; label: string };
}) {
  return (
    <div className="mb-6 flex items-baseline justify-between gap-6 lg:mb-8">
      <h2 id={id} className="type-heading">
        {title}
      </h2>
      <Link href={link.href} className="type-caption link shrink-0 py-3">
        {link.label}
      </Link>
    </div>
  );
}
