import { SiteHeader } from "@/components/site-header";

export default function Loading() {
  return (
    <>
      <SiteHeader />
      <div aria-hidden="true" className="md:grid md:grid-cols-2 lg:grid-cols-[3fr_2fr]">
        <div className="media aspect-product" />
      </div>
    </>
  );
}
