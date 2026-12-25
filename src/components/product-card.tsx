import Image from "next/image";
import Link from "next/link";
import { formatPrice, productHref, type Product } from "@/lib/catalog";

export function ProductCard({
  product,
  sizes,
  headingLevel: Heading = "h3",
  eager = false,
  stretch = false,
}: {
  product: Product;
  /** Rendered image width, as in `<img sizes>`. */
  sizes: string;
  headingLevel?: "h2" | "h3";
  /** For cards visible on load. */
  eager?: boolean;
  /** From md, let the image grow to fill a taller grid cell. */
  stretch?: boolean;
}) {
  return (
    <article className={`relative ${stretch ? "flex h-full flex-col" : ""}`}>
      <div
        className={`media ${product.cutout ? "media-product" : "aspect-product"} ${
          stretch ? "md:aspect-auto md:flex-1" : ""
        }`}
      >
        <Image
          src={product.photo.src}
          alt={product.photo.alt}
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
        />
      </div>
      <Heading className="type-caption mt-4">
        {/* The ::after covers the card, so the image is clickable too. */}
        <Link href={productHref(product)} className="link-quiet after:absolute after:inset-0">
          {product.name}
        </Link>
      </Heading>
      <p className="type-caption text-ink-muted">{product.detail}</p>
      <p className="type-caption mt-2 tabular-nums">{formatPrice(product.price)}</p>
    </article>
  );
}
