import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { getIndustries } from "@/services/content";
import { PageHero } from "@/components/sections/PageHero";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { Reveal } from "@/components/sections/MotionPrimitives";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Industries We Serve | B2B Automation Sectors",
  description:
    "STRIV Automation serves builders, real estate developers, architects, commercial complexes, hospitality properties, industrial warehouses, and fabricators with B2B access and shading products.",
  path: "/industries",
  image: "/images/product-zipscreen.jpg",
});

export default async function IndustriesPage() {
  const industries = await getIndustries();

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Industries We Serve", path: "/industries" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <PageHero
        eyebrow="Sectors & Applications"
        title="Industries We Serve"
        subtitle="B2B automation and access hardware tailored to the operational needs of developers, architects, commercial spaces, hospitality, and industry."
        image="/images/product-zipscreen.jpg"
        imageAlt="Modern hospitality and commercial terrace with STRIV zipscreen automation"
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal
            direction="up"
            className="mx-auto max-w-3xl text-center sm:mx-0 sm:text-left"
          >
            <h2 className="heading-section text-[#0A2240]">
              Practical automation built around each sector&apos;s realities.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Different commercial and architectural environments place
              different demands on gates, rolling shutters, drapery, locks, and
              shading. Here is how STRIV Automation supports each sector.
            </p>
          </Reveal>

          <div className="mt-14 space-y-12">
            {industries.map((industry, index) => (
              <Reveal
                key={industry.id}
                direction={index % 2 === 0 ? "right" : "left"}
                distance={24}
              >
                <div className="group overflow-hidden rounded-3xl border border-[#EAE8E0] bg-[#FAF9F6] transition-all duration-300 hover:border-[#0088E0]/35 hover:shadow-xl">
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div
                      className={`relative min-h-[260px] overflow-hidden lg:col-span-5 ${
                        index % 2 === 1 ? "lg:order-2" : ""
                      }`}
                    >
                      <Image
                        src={industry.image}
                        alt={industry.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>

                    <div className="p-8 sm:p-10 lg:col-span-7">
                      <p className="eyebrow-label text-[#0088E0]">
                        Sector 0{index + 1}
                      </p>
                      <h3 className="mt-2 text-2xl font-bold text-[#0A2240] sm:text-3xl">
                        {industry.name}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {industry.summary}
                      </p>

                      <div className="mt-7 grid grid-cols-1 gap-6 border-t border-[#E5E3DB] pt-6 sm:grid-cols-3">
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-[#0A2240]">
                            Key Challenges
                          </h4>
                          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600">
                            {industry.challenges.map((c) => (
                              <li key={c}>• {c}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-[#0088E0]">
                            STRIV Solutions
                          </h4>
                          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700">
                            {industry.solutions.map((s) => (
                              <li key={s} className="flex items-start gap-1.5">
                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0088E0]" />
                                <span>{s}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-[#0A2240]">
                            Business Benefits
                          </h4>
                          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600">
                            {industry.benefits.map((b) => (
                              <li key={b}>• {b}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <QuoteSection
        eyebrow="SECTOR-SPECIFIC B2B SUPPLY"
        title="Discuss automation requirements for your industry"
        sourcePage="/industries"
      />
    </>
  );
}
