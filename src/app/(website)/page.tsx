import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, ShieldCheck, Layers, Wrench } from "lucide-react";
import {
  getFaqs,
  getIndustries,
  getProducts,
  getProjects,
  getServices,
  getSiteSettings,
} from "@/services/content";
import { HeroSection } from "@/components/sections/HeroSection";
import { CompatibilityBanner } from "@/components/sections/CompatibilityBanner";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import {
  ImageReveal,
  MagneticButton,
  Reveal,
  SplitText,
  StaggerContainer,
  StaggerItem,
} from "@/components/sections/MotionPrimitives";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "STRIV AUTOMATION | B2B Automation & Access Products in Calicut, Kerala",
  description:
    "Premium B2B automation and access products — Gate Automation (Sliding, Swing, Roller), Shutter Motors, Curtain Motors, Digital Door Locks, and Zipscreen Automation from STRIV Automation, Kakkur, Calicut.",
  path: "/",
});

export default async function HomePage() {
  const [settings, products, services, industries, projects, faqs] =
    await Promise.all([
      getSiteSettings(),
      getProducts(),
      getServices(),
      getIndustries(),
      getProjects(),
      getFaqs(),
    ]);

  const featuredFaqs = faqs.filter((f) => f.featured).slice(0, 6);

  return (
    <>
      {/* 1. Cinematic Full-Viewport Hero */}
      <HeroSection
        eyebrow={settings.heroEyebrow}
        title={settings.heroTitle}
        subtitle={settings.heroSubtitle}
      />

      {/* 2. Factual B2B Pillars Strip (Staggered Entrance) */}
      <section
        id="pillars"
        className="border-b border-[#E5E3DB] bg-white py-14 lg:py-18"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <StaggerContainer
            stagger={0.1}
            className="grid grid-cols-1 gap-10 text-center md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#E5E3DB] md:text-left"
          >
            <StaggerItem className="md:pr-10">
              <p className="font-display text-3xl font-extrabold tracking-tight text-[#0A2240] sm:text-4xl">
                5 Core Systems
              </p>
              <p className="mt-2.5 text-base font-semibold text-slate-900">
                Complete Access &amp; Shading Portfolio
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Gate Automation, Shutter Motors, Curtain Motors, Digital Door
                Locks, and Zipscreen Automation from one B2B source.
              </p>
            </StaggerItem>

            <StaggerItem className="md:px-10">
              <p className="font-display text-3xl font-extrabold tracking-tight text-[#0088E0] sm:text-4xl">
                B2B Direct
              </p>
              <p className="mt-2.5 text-base font-semibold text-slate-900">
                Built for Trade &amp; Commercial Projects
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Tailored for builders, architects, fabricators, corporate
                facilities, hospitality groups, and integrators.
              </p>
            </StaggerItem>

            <StaggerItem className="md:pl-10">
              <p className="font-display text-3xl font-extrabold tracking-tight text-[#0A2240] sm:text-4xl">
                Kakkur, Calicut
              </p>
              <p className="mt-2.5 text-base font-semibold text-slate-900">
                Dedicated Consultation &amp; Supply Desk
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Direct technical product selection and B2B quotation support for
                commercial and residential developments.
              </p>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* 3. Company Introduction (Clip-Path Image Reveal + Directional Text) */}
      <section className="bg-[#F5F4EF] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <ImageReveal className="rounded-3xl shadow-xl">
                <div className="relative aspect-[4/3] bg-slate-200">
                  <Image
                    src="/images/about-architecture.jpg"
                    alt="STRIV Automation B2B engineering studio and modern automated architectural interiors"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </ImageReveal>
            </div>

            <Reveal
              direction="left"
              distance={26}
              className="text-center lg:col-span-6 lg:text-left"
            >
              <p className="eyebrow-label text-[#0088E0]">Who We Are</p>
              <SplitText
                text="Built for architects, developers, and commercial spaces"
                as="h2"
                className="heading-section mt-3 text-[#0A2240]"
              />
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                STRIV Automation is a B2B automation and access products company
                headquartered in Kakkur, Calicut. We supply dependable,
                architecturally refined motorization and access hardware built
                to perform cleanly across commercial, industrial, hospitality,
                and residential developments.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Rather than piecing together disconnected vendors for gates,
                shutters, curtains, locks, and exterior zipscreens, our B2B
                partners work with one focused team from specification to
                project delivery.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-5 lg:justify-start">
                <MagneticButton strength={0.18}>
                  <Link
                    href="/about"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#0A2240] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0088E0]"
                  >
                    <span>About STRIV Automation</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </MagneticButton>
                <Link
                  href="/contact#quote-form"
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2240] transition-colors hover:text-[#0088E0]"
                >
                  <span>Talk to our B2B desk</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Featured Products Catalogue (Staggered Cards with Hover Lift & Image Zoom) */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:items-end sm:text-left">
            <Reveal direction="up" className="max-w-2xl">
              <p className="eyebrow-label text-[#0088E0]">Product Range</p>
              <h2 className="heading-section mt-3 text-[#0A2240]">
                B2B Automation &amp; Access Hardware
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Five specialized product categories engineered for dependable
                daily operation across modern buildings.
              </p>
            </Reveal>
            <Link
              href="/products"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0088E0] transition-colors hover:text-[#0A2240]"
            >
              <span>View all products</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <StaggerContainer
            stagger={0.07}
            className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
          >
            {products.map((product) => (
              <StaggerItem key={product.id}>
                <Link
                  href={`/products/${product.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#EAE8E0] bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0088E0]/40 hover:shadow-[0_24px_60px_rgba(10,34,64,0.10)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#F5F4EF]">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col items-center p-6 text-center sm:items-stretch sm:text-left">
                    <div className="flex w-full flex-col items-center gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="eyebrow-label text-[#0088E0]">
                          {product.category}
                        </p>
                        <h3 className="mt-1.5 text-xl font-bold text-[#0A2240] transition-colors group-hover:text-[#0088E0]">
                          {product.name}
                        </h3>
                      </div>
                      <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5F4EF] text-[#0A2240] transition-all duration-300 group-hover:bg-[#0088E0] group-hover:text-white sm:inline-flex">
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>

                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                      {product.shortDescription}
                    </p>

                    {product.variants && product.variants.length > 0 && (
                      <div className="mt-5 flex w-full flex-wrap justify-center gap-1.5 border-t border-slate-100 pt-4 sm:justify-start">
                        {product.variants.map((variant) => (
                          <span
                            key={variant}
                            className="rounded-full bg-[#F5F4EF] px-2.5 py-1 text-[11px] font-medium text-slate-700 transition-colors group-hover:bg-[#0088E0]/8"
                          >
                            {variant}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 5. Core Automation Solutions (Warm Stone, Alternating Entrance) */}
      <section className="bg-[#F5F4EF] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:items-end sm:text-left">
            <Reveal direction="up" className="max-w-2xl">
              <p className="eyebrow-label text-[#0088E0]">
                Core Automation Solutions
              </p>
              <h2 className="heading-section mt-3 text-[#0A2240]">
                Think in building workflows, not isolated hardware.
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Every solution is structured around how commercial properties,
                warehouses, hospitality venues, and modern residences actually
                operate.
              </p>
            </Reveal>
            <Link
              href="/solutions"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0088E0] transition-colors hover:text-[#0A2240]"
            >
              <span>Explore all solutions</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
            {services.map((service, idx) => (
              <Reveal
                key={service.id}
                direction={idx % 2 === 0 ? "right" : "left"}
                distance={22}
                delay={0.05}
              >
                <Link
                  href={`/solutions/${service.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-xs ring-1 ring-[#E5E3DB] transition-all duration-300 hover:-translate-y-1.5 hover:ring-[#0088E0]/40 hover:shadow-2xl"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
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
                        <h3 className="mt-1.5 text-2xl font-bold text-[#0A2240] transition-colors group-hover:text-[#0088E0]">
                          {service.title}
                        </h3>
                      </div>
                      <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0088E0]" />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {service.shortDescription}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                      {service.benefits.slice(0, 2).map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 text-xs text-slate-700"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0088E0]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Industries We Serve */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:items-end sm:text-left">
            <Reveal direction="up" className="max-w-2xl">
              <p className="eyebrow-label text-[#0088E0]">
                Industries We Serve
              </p>
              <h2 className="heading-section mt-3 text-[#0A2240]">
                Trusted across sectors that demand dependability
              </h2>
            </Reveal>
            <Link
              href="/industries"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0088E0] transition-colors hover:text-[#0A2240]"
            >
              <span>View industry solutions</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <StaggerContainer
            stagger={0.06}
            className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {industries.map((ind) => (
              <StaggerItem key={ind.id}>
                <Link
                  href="/industries"
                  className="group flex h-full flex-col items-center justify-between rounded-2xl border border-[#EAE8E0] bg-[#FAF9F6] p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#0088E0]/45 hover:bg-white hover:shadow-[0_16px_40px_rgba(10,34,64,0.07)] sm:items-start sm:text-left"
                >
                  <div>
                    <h3 className="text-lg font-bold text-[#0A2240] transition-colors group-hover:text-[#0088E0]">
                      {ind.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {ind.summary}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0088E0]">
                    Explore challenges &amp; solutions
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 7. How We Partner (01 / 02 / 03 Process Cards) */}
      <section className="bg-[#F5F4EF] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal direction="up" className="mx-auto max-w-2xl text-center md:mx-0 md:text-left">
            <p className="eyebrow-label text-[#0088E0]">How We Partner</p>
            <h2 className="heading-section mt-3 text-[#0A2240]">
              From BOQ specification to dependable site performance
            </h2>
            <p className="mt-3 text-base text-slate-600">
              A clear, engineering-minded B2B workflow built to save time for
              architects, developers, contractors, and facility owners.
            </p>
          </Reveal>

          <StaggerContainer
            stagger={0.1}
            className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3"
          >
            {[
              {
                num: "01",
                title: "Consultation & Specification",
                desc: "Share your architectural drawings, opening dimensions, or project BOQ. We help match the right gate, shutter, curtain, lock, or zipscreen hardware.",
                icon: Layers,
                image: "/images/about-architecture.jpg",
              },
              {
                num: "02",
                title: "Structured B2B Supply",
                desc: "Transparent project quotations and consolidated sourcing across all five STRIV automation categories with clear delivery coordination.",
                icon: ShieldCheck,
                image: "/images/product-gate-automation.jpg",
              },
              {
                num: "03",
                title: "Technical Alignment & Support",
                desc: "Pre-installation electrical and civil guidance for your site team, followed by responsive post-supply technical assistance.",
                icon: Wrench,
                image: "/images/product-zipscreen.jpg",
              },
            ].map((step) => (
              <StaggerItem key={step.num}>
                <div className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-xs ring-1 ring-[#E5E3DB] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <Image
                      src={step.image}
                      alt={step.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col items-center p-7 text-center md:items-start md:text-left">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0088E0]/40 font-display text-xs font-bold text-[#0088E0] transition-colors group-hover:bg-[#0088E0] group-hover:text-white">
                      {step.num}
                    </span>
                    <h3 className="mt-5 text-xl font-bold text-[#0A2240]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 8. Engineering Standards Banner */}
      <CompatibilityBanner />

      {/* 9. Featured Projects (Only renders verified projects when added in Firestore) */}
      {projects.length > 0 && (
        <section className="bg-[#F5F4EF] py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <Reveal direction="up">
                <p className="eyebrow-label text-[#0088E0]">
                  Featured Projects
                </p>
                <h2 className="heading-section mt-2 text-[#0A2240]">
                  Recent B2B Deployments
                </h2>
              </Reveal>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0088E0] hover:text-[#0A2240]"
              >
                <span>All case studies</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <StaggerContainer
              stagger={0.08}
              className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3"
            >
              {projects.slice(0, 3).map((proj) => (
                <StaggerItem key={proj.id}>
                  <div className="group overflow-hidden rounded-3xl bg-white ring-1 ring-[#E5E3DB] transition-all hover:-translate-y-1 hover:shadow-xl">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={proj.image}
                        alt={proj.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <p className="eyebrow-label text-[#0088E0]">
                        {proj.industry}
                      </p>
                      <h3 className="mt-1.5 text-lg font-bold text-[#0A2240]">
                        {proj.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 line-clamp-3">
                        {proj.overview}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}

      {/* 10. B2B Consultation & Quote Form */}
      <QuoteSection sourcePage="/" />

      {/* 11. FAQ Section (Split Layout) */}
      <section className="border-t border-[#E5E3DB] bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal direction="up" className="text-center lg:col-span-4 lg:text-left">
              <p className="eyebrow-label text-[#0088E0]">Common Questions</p>
              <h2 className="heading-section mt-3 text-[#0A2240]">
                Why STRIV: Your Questions Answered
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Answers for builders, architects, fabricators, and commercial
                decision-makers evaluating STRIV Automation.
              </p>
              <Link
                href="/faqs"
                className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0088E0] hover:text-[#0A2240]"
              >
                <span>Browse all FAQs</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>

            <Reveal direction="up" delay={0.1} className="lg:col-span-8">
              <FaqAccordion items={featuredFaqs} variant="minimal" />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
