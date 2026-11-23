import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { getProjects } from "@/services/content";
import { PageHero } from "@/components/sections/PageHero";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Projects & Case Studies | B2B Deployments",
  description:
    "Explore verified commercial, industrial, and architectural automation projects supplied by STRIV Automation across gate, shutter, curtain, digital lock, and zipscreen systems.",
  path: "/projects",
  image: "/images/hero-gate.jpg",
});

export default async function ProjectsPage() {
  const projects = await getProjects();

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Projects & Case Studies", path: "/projects" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <PageHero
        eyebrow="Portfolio & Deployments"
        title="Projects & Case Studies"
        subtitle="Real B2B automation deployments across commercial, industrial, hospitality, and architectural developments."
        image="/images/hero-gate.jpg"
        imageAlt="STRIV Automation B2B project installations"
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {projects.length > 0 ? (
            <div className="space-y-12">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="overflow-hidden rounded-3xl border border-[#EAE8E0] bg-[#FAF9F6]"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="relative min-h-[280px] lg:col-span-5">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-8 sm:p-10 lg:col-span-7">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="rounded-full bg-[#0088E0]/10 px-3 py-1 text-xs font-semibold text-[#0088E0]">
                          {project.industry}
                        </span>
                        {project.location && (
                          <span className="text-xs font-medium text-slate-500">
                            {project.location}
                          </span>
                        )}
                      </div>
                      <h2 className="mt-3 text-2xl font-bold text-[#0A2240] sm:text-3xl">
                        {project.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {project.overview}
                      </p>

                      <div className="mt-6 border-t border-[#E5E3DB] pt-5">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-[#0A2240]">
                          Solution Implemented
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-700">
                          {project.solutionImplemented}
                        </p>
                      </div>

                      {project.results && project.results.length > 0 && (
                        <div className="mt-5">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-[#0088E0]">
                            Verified Outcomes
                          </h3>
                          <ul className="mt-2.5 space-y-1.5">
                            {project.results.map((r) => (
                              <li
                                key={r}
                                className="flex items-start gap-2 text-sm text-slate-700"
                              >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0088E0]" />
                                <span>{r}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-3xl rounded-3xl border border-[#EAE8E0] bg-[#F5F4EF] p-10 text-center sm:p-14">
              <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#0088E0] shadow-xs">
                <Layers className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-2xl font-bold text-[#0A2240] sm:text-3xl">
                Verified Case Studies Published Directly by Our Team
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                We only publish verified client deployments and project
                documentation. As our team publishes completed commercial,
                industrial, and architectural case studies through our portal,
                they appear here automatically.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0A2240] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0088E0]"
                >
                  Explore Product Catalogue
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#quote-form"
                  className="inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0A2240] ring-1 ring-[#DFDCD2] transition-colors hover:bg-slate-50"
                >
                  Discuss Your Project
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      <QuoteSection
        eyebrow="START A NEW PROJECT"
        title="Planning a commercial or residential automation project?"
        sourcePage="/projects"
      />
    </>
  );
}
