import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";
import { getProductBySlug, getProducts } from "@/services/content";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { buildWhatsAppUrl } from "@/config/site";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildProductJsonLd,
} from "@/lib/seo/metadata";

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    return buildPageMetadata({
      title: "Product Not Found",
      description: "The requested product could not be found.",
      path: `/products/${slug}`,
    });
  }

  return buildPageMetadata({
    title: product.seoTitle || `${product.name} | B2B Automation Hardware`,
    description: product.seoDescription || product.shortDescription,
    path: `/products/${product.slug}`,
    image: product.image,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, allProducts] = await Promise.all([
    getProductBySlug(slug),
    getProducts(),
  ]);

  if (!product) {
    notFound();
  }

  const related = allProducts.filter((p) => p.slug !== product.slug).slice(0, 3);
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: product.name, path: `/products/${product.slug}` },
  ]);
  const productJsonLd = buildProductJsonLd(product);

  const whatsappUrl = buildWhatsAppUrl(
    `Hello STRIV Automation, I would like to request a B2B quote for ${product.name}.`
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      <section className="bg-[#F5F4EF] pt-32 pb-16 lg:pt-36 lg:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-600 transition-colors hover:text-[#0088E0]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all products
          </Link>

          <div className="mt-8 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-[#E5E3DB]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="text-center lg:col-span-6 lg:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0088E0]">
                {product.category}
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0A2240] sm:text-4xl lg:text-5xl">
                {product.name}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-700">
                {product.description}
              </p>

              {product.variants && product.variants.length > 0 && (
                <div className="mt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                    Available Configurations
                  </p>
                  <div className="mt-2.5 flex flex-wrap justify-center gap-2 lg:justify-start">
                    {product.variants.map((variant) => (
                      <span
                        key={variant}
                        className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0A2240] ring-1 ring-[#E5E3DB]"
                      >
                        {variant}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
                <a
                  href="#quote-form"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0088E0] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0073BE]"
                >
                  Request a Quote
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0A2240] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
                >
                  <WhatsAppIcon className="h-4 w-4 fill-white text-white" />
                  WhatsApp Enquiry
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Highlights & Applications */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div className="rounded-3xl border border-[#EAE8E0] bg-[#FAF9F6] p-8 text-center sm:text-left">
              <h2 className="text-xl font-bold text-[#0A2240]">
                Key B2B Highlights
              </h2>
              <ul className="mt-5 space-y-4 sm:space-y-3.5">
                {product.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex flex-col items-center gap-1.5 text-sm leading-relaxed text-slate-700 sm:flex-row sm:items-start sm:gap-3"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0088E0]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-[#EAE8E0] bg-[#FAF9F6] p-8 text-center sm:text-left">
              <h2 className="text-xl font-bold text-[#0A2240]">
                Ideal Applications
              </h2>
              <ul className="mt-5 space-y-4 sm:space-y-3.5">
                {product.applications.map((item) => (
                  <li
                    key={item}
                    className="flex flex-col items-center gap-1.5 text-sm leading-relaxed text-slate-700 sm:flex-row sm:items-start sm:gap-3"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0088E0]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Technical Specifications Table (only shown when verified specs are entered in Admin/Firestore) */}
          {product.specifications && product.specifications.length > 0 && (
            <div className="mt-12 rounded-3xl border border-[#EAE8E0] bg-white p-8">
              <h2 className="text-xl font-bold text-[#0A2240]">
                Technical Specifications
              </h2>
              <div className="mt-6 divide-y divide-[#EAE8E0] border-t border-b border-[#EAE8E0]">
                {product.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 gap-2 py-3.5 text-sm sm:grid-cols-3"
                  >
                    <span className="font-semibold text-[#0A2240]">
                      {spec.label}
                    </span>
                    <span className="text-slate-700 sm:col-span-2">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Related Products */}
          <div className="mt-16 border-t border-[#EAE8E0] pt-14">
            <h2 className="text-2xl font-bold text-[#0A2240]">
              Explore Other Product Lines
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/products/${item.slug}`}
                  className="group overflow-hidden rounded-2xl border border-[#EAE8E0] bg-white transition-all hover:shadow-md"
                >
                  <div className="relative aspect-[4/3] bg-[#F5F4EF]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-bold text-[#0A2240] group-hover:text-[#0088E0]">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                      {item.shortDescription}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <QuoteSection
        eyebrow={`ENQUIRE ABOUT ${product.name.toUpperCase()}`}
        title={`Request a B2B quote for ${product.name}`}
        defaultSolution={
          product.slug === "gate-automation"
            ? "Gate Automation (Sliding / Swing / Roller)"
            : product.name
        }
        productName={product.name}
        sourcePage={`/products/${product.slug}`}
      />
    </>
  );
}
