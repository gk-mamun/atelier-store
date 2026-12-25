import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { SectionHeader } from "@/components/section-header";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getCategories, getProducts, getProductsByIds } from "@/db/queries";
import {
  atelierPhoto,
  atelierSteps,
  coatIds,
  collections,
  heroPhoto,
  newArrivalIds,
  outerwearPhoto,
  tailoringIds,
} from "@/lib/sample-data";

export default async function Home() {
  const [categories, products, newArrivals, coats, tailoring] = await Promise.all([
    getCategories(),
    getProducts(),
    getProductsByIds(newArrivalIds),
    getProductsByIds(coatIds),
    getProductsByIds(tailoringIds),
  ]);
  const [lead, ...arrivals] = newArrivals;

  return (
    <div className="relative">
      <SiteHeader overlay />

      <main>
        <div className="media media-hero">
          <Image
            src={heroPhoto.src}
            alt={heroPhoto.alt}
            fill
            sizes="(min-width: 48rem) 100vw, 150vw"
            preload
            fetchPriority="high"
          />
          <div className="media-overlay items-start text-left">
            <h1 className="type-display max-w-xs lg:max-w-sm">Coats for a long winter</h1>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
              <Link href="/products/textured-coat" className="btn btn-primary">
                View this coat
              </Link>
              <Link href="/shop/women" className="type-caption link py-3">
                Shop women
              </Link>
            </div>
          </div>
        </div>

        {/* One large piece, four small ones */}
        <section aria-labelledby="new-title" className="shell section">
          <SectionHeader
            id="new-title"
            title="New bags and shoes"
            link={{ href: "/shop", label: "Shop all" }}
          />
          <ul className="grid-products md:grid-cols-4">
            {lead && (
              <li className="col-span-2 md:row-span-2">
                <ProductCard product={lead} sizes="(min-width: 48rem) 50vw, 100vw" stretch />
              </li>
            )}
            {arrivals.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} sizes="(min-width: 48rem) 25vw, 50vw" />
              </li>
            ))}
          </ul>
        </section>

        {/* Editorial photo to the page edge, with the coats beside it */}
        <section aria-labelledby="coats-title" className="lg:grid lg:grid-cols-[5fr_7fr]">
          <div className="media aspect-product md:max-lg:aspect-square">
            <Image
              src={outerwearPhoto.src}
              alt={outerwearPhoto.alt}
              fill
              sizes="(min-width: 64rem) 85vw, (min-width: 48rem) 150vw, 200vw"
              className="object-[55%_50%]"
            />
            <Link
              href="/products/russet-coat"
              className="type-caption link absolute top-3 left-gutter py-3"
            >
              Single-breasted coat
            </Link>
          </div>
          <div className="flex flex-col justify-between gap-10 px-gutter pt-10 lg:pt-0">
            <div>
              <h2 id="coats-title" className="type-display">
                Long coats
              </h2>
              <p className="type-body mt-3 max-w-sm">
                Heavy wool that falls below the knee, belted or worn open over tailoring.
              </p>
            </div>
            <ul className="grid-products md:grid-cols-2 lg:grid-cols-2">
              {coats.map((product) => (
                <li key={product.id}>
                  <ProductCard product={product} sizes="(min-width: 64rem) 27vw, 50vw" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Three large pieces: a swipe rail on small screens */}
        <section aria-labelledby="tailoring-title" className="section">
          <div className="shell">
            <SectionHeader
              id="tailoring-title"
              title="Tailoring"
              link={{ href: "/shop", label: "Shop all" }}
            />
          </div>
          <ul className="rail md:gap-2">
            {tailoring.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} sizes="(min-width: 48rem) 33vw, 80vw" />
              </li>
            ))}
          </ul>
        </section>

        <section aria-label="Shop by category" className="grid-split">
          {collections.map(({ category, photo }) => (
            <div key={category} className="media aspect-product">
              <Image src={photo.src} alt={photo.alt} fill sizes="50vw" />
              <div className="media-overlay items-start gap-0 pb-4 text-left lg:pb-10">
                <h2 className="type-display">
                  <Link
                    href={`/shop/${category}`}
                    className="link-quiet after:absolute after:inset-0"
                  >
                    {categories.find(({ slug }) => slug === category)?.name}
                  </Link>
                </h2>
                <p className="type-caption mt-1">
                  {products.filter((product) => product.category === category).length} pieces
                </p>
              </div>
            </div>
          ))}
        </section>

        <section
          id="atelier"
          aria-labelledby="atelier-title"
          className="shell section grid gap-10 md:grid-cols-2 md:gap-grid lg:grid-cols-[5fr_1fr_6fr] lg:gap-0"
        >
          <div className="media aspect-square lg:aspect-[4/3]">
            <Image
              src={atelierPhoto.src}
              alt={atelierPhoto.alt}
              fill
              sizes="(min-width: 48rem) 60vw, 150vw"
            />
          </div>
          <div className="flex flex-col justify-between gap-10 lg:col-start-3">
            <h2 id="atelier-title" className="type-display max-w-md">
              How a bag is made
            </h2>
            <ol>
              {atelierSteps.map((step) => (
                <li
                  key={step.name}
                  className="grid gap-1 border-t py-5 lg:grid-cols-[1fr_2fr] lg:gap-6"
                >
                  <h3 className="type-title">{step.name}</h3>
                  <p className="type-body">{step.line}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
