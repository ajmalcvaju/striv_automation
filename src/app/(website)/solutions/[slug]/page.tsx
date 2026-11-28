import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ArrowRight } from "lucide-react";
import { getProducts, getServiceBySlug, getServices } from "@/services/content";
import { QuoteSection } from "@/components/sections/QuoteSection";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/lib/seo/metadata";

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) {
    return buildPageMetadata({
      title: "Solution Not Found",
      description: "The requested automation solution could not be found.",
      path: `/solutions/${slug}`,
    });
  }

  return buildPageMetadata({
    title: service.seoTitle || `${service.title} | B2B Automation Solutions`,
    description: service.seoDescription || service.shortDescription,
    path: `/solutions/${service.slug}`,
    image: service.image,
  });
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [service, allProducts] = await Promise.all([
    getServiceBySlug(slug),
    getProducts(),
  ]);

  if (!service) {
    notFound();
  }

  const relatedProducts = service.relatedProducts?.length
    ? allProducts.filter((p) => service.relatedProducts?.includes(p.slug))
    : allProducts.slice(0, 2);

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Solutions", path: "/solutions" },
    { name: service.title, path: `/solutions/${service.slug}` },
  ]);
  const serviceJsonLd = buildServiceJsonLd(service);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <section className="bg-[#F5F4EF] pt-32 pb-16 lg:pt-36 lg:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-600 transition-colors hover:text-[#0088E0]"
          >
            <ArrowLeft className="h-4 w-4" />
            All Solutions
          </Link>

          <div className="mt-8 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="text-center lg:col-span-6 lg:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0088E0]">
                {service.subtitle}
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0A2240] sm:text-4xl lg:text-5xl">
                {service.title}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-700">
                {service.description}
              </p>
              <div className="mt-8 flex justify-center lg:justify-start">
                <a
                  href="#quote-form"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0088E0] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0073BE]"
                >
                  Request Solution Quote
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-[#E5E3DB]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-[#EAE8E0] bg-[#FAF9F6] p-8 text-center sm:text-left">
              <h2 className="text-xl font-bold text-[#0A2240]">
                Business &amp; Operational Benefits
              </h2>
              <ul className="mt-5 space-y-4 sm:space-y-3.5">
                {service.benefits.map((b) => (
                  <li
                    key={b}
                    className="flex flex-col items-center gap-1.5 text-sm leading-relaxed text-slate-700 sm:flex-row sm:items-start sm:gap-3"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0088E0]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-[#EAE8E0] bg-[#FAF9F6] p-8 text-center sm:text-left">
              <h2 className="text-xl font-bold text-[#0A2240]">
                Primary Applications
              </h2>
              <ul className="mt-5 space-y-4 sm:space-y-3.5">
                {service.applications.map((app) => (
                  <li
                    key={app}
                    className="flex flex-col items-center gap-1.5 text-sm leading-relaxed text-slate-700 sm:flex-row sm:items-start sm:gap-3"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0088E0]" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {relatedProducts.length > 0 && (
            <div className="mt-16 border-t border-[#EAE8E0] pt-14">
              <h2 className="text-2xl font-bold text-[#0A2240]">
                Hardware Used in This Solution
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {relatedProducts.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    className="group overflow-hidden rounded-2xl border border-[#EAE8E0] bg-white transition-all hover:shadow-md"
                  >
                    <div className="relative aspect-[4/3] bg-[#F5F4EF]">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="text-base font-bold text-[#0A2240] group-hover:text-[#0088E0]">
                        {product.name}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600">
                        {product.shortDescription}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <QuoteSection
        eyebrow="PROJECT CONSULTATION"
        title={`Discuss ${service.title} for your project`}
        sourcePage={`/solutions/${service.slug}`}
      />
    </>
  );
}
