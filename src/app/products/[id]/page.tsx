import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { SectionHeader } from "@/components/section-header";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getCategories, getProduct, getProducts } from "@/db/queries";
import { formatPrice } from "@/lib/catalog";

type Props = PageProps<"/products/[id]">;

const moreTitle: Record<string, string> = {
  women: "More for women",
  men: "More for men",
  bags: "More bags",
  shoes: "More shoes",
};

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map(({ id }) => ({ id }));
}

async function findProduct(params: Props["params"]) {
  const { id } = await params;
  return (await getProduct(id)) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name, detail } = await findProduct(params);
  return { title: `${name} | Atelier Store`, description: `${name} in ${detail.toLowerCase()}.` };
}

export default async function ProductPage({ params }: Props) {
  const product = await findProduct(params);
  const [categories, sameCategory] = await Promise.all([
    getCategories(),
    getProducts(product.category),
  ]);
  const category = categories.find(({ slug }) => slug === product.category)!;
  const categoryHref = `/shop/${category.slug}`;
  const related = sameCategory.filter((other) => other.id !== product.id).slice(0, 4);

  return (
    <>
      <SiteHeader />
      <main>
        <article className="md:grid md:grid-cols-2 lg:grid-cols-[3fr_2fr]">
          <div className={`media ${product.cutout ? "media-product" : "aspect-product"}`}>
            <Image
              src={product.photo.src}
              alt={product.photo.alt}
              fill
              sizes="(min-width: 64rem) 60vw, (min-width: 48rem) 50vw, 100vw"
              preload
              fetchPriority="high"
            />
          </div>

          {/* Stays in view while the taller photo scrolls past */}
          <div className="px-gutter pt-8 pb-section md:sticky md:top-0 md:self-start lg:pt-16">
            <Link href={categoryHref} className="type-caption link-quiet inline-block py-3">
              {category.name}
            </Link>
            <h1 className="type-display mt-2">{product.name}</h1>
            <p className="type-body mt-2 text-ink-muted">{product.detail}</p>
            <p className="type-body mt-6 tabular-nums">{formatPrice(product.price)}</p>

            <dl className="mt-10 border-b">
              <Row term="Color">{product.color}</Row>
              <Row term={product.sizes.length ? "Sizes" : "Size"}>
                {product.sizes.length ? product.sizes.join(", ") : "One size"}
              </Row>
              <Row term="Availability">{product.stock > 0 ? "In stock" : "Sold out"}</Row>
            </dl>
          </div>
        </article>

        <section aria-labelledby="related-title" className="section border-t px-4">
          <SectionHeader
            id="related-title"
            title={moreTitle[category.slug] ?? `More ${category.name.toLowerCase()}`}
            link={{ href: categoryHref, label: "View all" }}
          />
          <ul className="grid-products md:grid-cols-4">
            {related.map((other) => (
              <li key={other.id}>
                <ProductCard product={other} sizes="(min-width: 48rem) 25vw, 50vw" />
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function Row({ term, children }: { term: string; children: string }) {
  return (
    <div className="grid grid-cols-[1fr_2fr] gap-6 border-t py-4">
      <dt className="type-label leading-6">{term}</dt>
      <dd className="type-body">{children}</dd>
    </div>
  );
}
