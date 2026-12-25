import { ResultsFallback } from "@/components/product-listing";
import { SiteHeader } from "@/components/site-header";

export default function Loading() {
  return (
    <>
      <SiteHeader />
      {/* Same height as the title and category links, so nothing jumps. */}
      <div className="h-34 lg:h-38" />
      <ResultsFallback />
    </>
  );
}
