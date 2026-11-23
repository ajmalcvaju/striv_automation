import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { getServices } from "@/services/content";
import { PageHero } from "@/components/sections/PageHero";
import { CompatibilityBanner } from "@/components/sections/CompatibilityBanner";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { Reveal } from "@/components/sections/MotionPrimitives";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "B2B Automation Solutions & Commercial Services",
  description:
    "Explore STRIV Automation's B2B solutions for perimeter gate access, commercial & industrial shutter automation, curtain & zipscreen shading, and smart digital door access.",
  path: "/solutions",
  image: "/images/product-shutter-motors.jpg",
});

export default async function SolutionsPage() {
  const services = await getServices();

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Solutions", path: "/solutions" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <PageHero
        eyebrow="B2B Automation Solutions"
        title="Automation Solutions"
        subtitle="Structured access, motorization, and shading systems engineered around commercial, industrial, and architectural workflows."
        image="/images/product-shutter-motors.jpg"
        imageAlt="STRIV Automation commercial and industrial automation solutions"
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal
            direction="up"
            className="mx-auto max-w-3xl text-center sm:mx-0 sm:text-left"
          >
            <h2 className="heading-section text-[#0A2240]">
              Complete B2B automation solutions, built around real site demands.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Whether you are specifying perimeter gates for a gated community,
              motorized shutters for a retail complex, silent drapery for a
              hotel, or zipscreens for a commercial deck, our team helps match
              the right hardware to every opening.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
            {services.map((service, idx) => (
              <Reveal
                key={service.id}
                direction={idx % 2 === 0 ? "right" : "left"}
                distance={22}
              >
                <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#EAE8E0] bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0088E0]/40 hover:shadow-2xl">
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#F5F4EF]">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="eyebrow-label text-[#0088E0]">
                          {service.subtitle}
                        </p>
                        <h3 className="mt-1.5 text-2xl font-bold text-[#0A2240]">
                          {service.title}
                        </h3>
                      </div>
                      <Link
                        href={`/solutions/${service.slug}`}
                        aria-label={`View details for ${service.title}`}
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5F4EF] text-[#0A2240] transition-colors hover:bg-[#0088E0] hover:text-white"
                      >
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-5 border-t border-slate-100 pt-5 sm:grid-cols-2">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0A2240]">
                          Business Benefits
                        </p>
                        <ul className="mt-2.5 space-y-2">
                          {service.benefits.slice(0, 3).map((b) => (
                            <li
                              key={b}
                              className="flex items-start gap-2 text-xs text-slate-600"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0088E0]" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0A2240]">
                          Applications
                        </p>
                        <ul className="mt-2.5 space-y-1.5 text-xs text-slate-600">
                          {service.applications.map((a) => (
                            <li key={a}>• {a}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
                      <Link
                        href={`/solutions/${service.slug}`}
                        className="text-sm font-semibold text-[#0A2240] transition-colors hover:text-[#0088E0]"
                      >
                        Explore solution details →
                      </Link>
                      <a
                        href="#quote-form"
                        className="rounded-full bg-[#0088E0] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0073BE]"
                      >
                        Enquire
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CompatibilityBanner />

      <QuoteSection
        eyebrow="SOLUTION CONSULTATION"
        title="Plan your project automation with STRIV"
        sourcePage="/solutions"
      />
    </>
  );
}
