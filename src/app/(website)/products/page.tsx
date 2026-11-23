import { getProducts } from "@/services/content";
import { PageHero } from "@/components/sections/PageHero";
import { ProductsFilterGrid } from "@/components/sections/ProductsFilterGrid";
import { CompatibilityBanner } from "@/components/sections/CompatibilityBanner";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "B2B Automation & Access Products Catalogue",
  description:
    "Explore STRIV Automation's B2B product range: Gate Automation (Sliding, Swing, Roller), Shutter Motors, Curtain Motors, Digital Door Locks, and Zipscreen Automation.",
  path: "/products",
  image: "/images/product-gate-automation.jpg",
});

export default async function ProductsPage() {
  const products = await getProducts();

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <PageHero
        eyebrow="Product Catalogue"
        title="STRIV Automation Products"
        subtitle="Commercial and architectural automation hardware across gates, rolling shutters, curtains, digital locks, and exterior zipscreens."
        image="/images/product-gate-automation.jpg"
        imageAlt="STRIV Automation B2B product range"
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center sm:mx-0 sm:text-left">
            <h2 className="heading-section text-[#0A2240]">
              Reliable B2B hardware, built for everyday performance.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Every product category supplied by STRIV Automation is selected to
              meet the demands of builders, architects, commercial operators,
              and integrators. Select any product below to explore applications
              or request a project quotation.
            </p>
          </div>

          <div className="mt-10">
            <ProductsFilterGrid products={products} />
          </div>
        </div>
      </section>

      <CompatibilityBanner />

      <QuoteSection
        eyebrow="BULK & PROJECT PRICING"
        title="Need a product quotation or specification sheet?"
        sourcePage="/products"
      />
    </>
  );
}
