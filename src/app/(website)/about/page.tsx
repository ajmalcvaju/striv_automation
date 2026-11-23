import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { QuoteSection } from "@/components/sections/QuoteSection";
import {
  ImageReveal,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/sections/MotionPrimitives";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "About Us | B2B Automation & Access Products",
  description:
    "Learn about STRIV Automation in Kakkur, Calicut — our B2B mission, engineering principles, and commitment to supplying dependable gate, shutter, curtain, door lock, and zipscreen automation.",
  path: "/about",
  image: "/images/about-architecture.jpg",
});

const PRINCIPLES = [
  {
    num: "01",
    eyebrow: "B2B-FIRST FOCUS",
    title: "Built for projects, not one-off retail.",
    body: [
      "Commercial buildings, residential developments, and industrial sites require more than off-the-shelf hardware. They demand consistent product quality, predictable B2B supply, and clear technical alignment from the planning stage.",
      "STRIV Automation focuses exclusively on serving builders, architects, fabricators, contractors, and business owners with dependable automation and access products.",
    ],
    closing: "Focused B2B hardware. Reliable project delivery.",
  },
  {
    num: "02",
    eyebrow: "ARCHITECTURAL INTEGRATION",
    title: "Technology that respects the design of the space.",
    body: [
      "Whether it is a sleek slatted sliding gate, a concealed motorized curtain track, an executive digital door lock, or an exterior zipscreen pergola, automation should elevate the architecture rather than clutter it.",
      "We help architects and project teams plan power points, clearances, and hardware selection early so the final installation looks intentional and refined.",
    ],
    closing: "Clean integration. Modern aesthetics.",
  },
  {
    num: "03",
    eyebrow: "COMPLETE ACCESS PORTFOLIO",
    title: "Five core automation lines under one roof.",
    body: [
      "Coordinating separate suppliers for gates, rolling shutters, drapery motors, digital door locks, and outdoor zipscreens slows down projects and creates accountability gaps.",
      "STRIV brings all five essential building automation and access product lines into one cohesive B2B supply desk.",
    ],
    closing: "One B2B partner across perimeter, entry, and shading.",
  },
  {
    num: "04",
    eyebrow: "DEPENDABLE SUPPORT",
    title: "Responsive guidance before and after supply.",
    body: [
      "From evaluating opening dimensions and selecting the right motor capacity to supporting your electrical and fabrication teams, we treat every project enquiry with technical seriousness.",
      "Based in Kakkur, Calicut, our team stays accessible by phone, WhatsApp, and email so your site never stalls waiting for answers.",
    ],
    closing: "Built for a smarter tomorrow — backed by people you can reach.",
  },
];

export default function AboutPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <PageHero
        eyebrow="About STRIV Automation"
        title="Our Story"
        subtitle="B2B automation and access products engineered for modern commercial, industrial, and architectural spaces."
        image="/images/about-architecture.jpg"
        imageAlt="STRIV Automation modern architectural studio"
      />

      {/* Introduction & Four Pillars */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal
            direction="up"
            className="mx-auto max-w-3xl text-center lg:mx-0 lg:text-left"
          >
            <h2 className="heading-section text-[#0A2240]">
              B2B automation and access systems, built for a smarter tomorrow.
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <StaggerContainer
              stagger={0.07}
              className="space-y-6 text-center text-base leading-relaxed text-slate-600 lg:col-span-7 lg:text-left"
            >
              <StaggerItem>
                <p>
                  STRIV Automation is a B2B automation and access products
                  company headquartered in Kakkur, Calicut. We supply
                  specialized motorization and access hardware across five core
                  categories: Gate Automation (Sliding, Swing, and Roller),
                  Shutter Motors, Curtain Motors, Digital Door Locks, and
                  Zipscreen Automation.
                </p>
              </StaggerItem>

              <StaggerItem>
                <p>
                  <strong className="font-semibold text-[#0A2240]">
                    We supply purpose-built hardware.
                  </strong>{" "}
                  Automation and access products chosen for everyday reliability
                  in commercial, industrial, hospitality, and residential
                  environments.
                </p>
              </StaggerItem>

              <StaggerItem>
                <p>
                  <strong className="font-semibold text-[#0A2240]">
                    We partner with professionals.
                  </strong>{" "}
                  We work directly with builders, architects, interior
                  designers, gate &amp; shutter fabricators, corporate facility
                  teams, and system integrators.
                </p>
              </StaggerItem>

              <StaggerItem>
                <p>
                  <strong className="font-semibold text-[#0A2240]">
                    We simplify B2B procurement.
                  </strong>{" "}
                  Instead of managing fragmented suppliers for perimeter gates,
                  rolling shutters, interior drapery, digital locks, and outdoor
                  zipscreens, projects source cleanly from one responsive team.
                </p>
              </StaggerItem>

              <StaggerItem>
                <p>
                  <strong className="font-semibold text-[#0A2240]">
                    We support every stage.
                  </strong>{" "}
                  From early-stage BOQ quotation and product matching to site
                  coordination, we stand behind the hardware we supply.
                </p>
              </StaggerItem>
            </StaggerContainer>

            <div className="lg:col-span-5">
              <ImageReveal className="rounded-3xl shadow-xl">
                <div className="relative aspect-[4/3] bg-[#F5F4EF]">
                  <Image
                    src="/images/hero-gate.jpg"
                    alt="Modern architectural automated gate supplied by STRIV Automation"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </ImageReveal>
            </div>
          </div>

          {/* Vision & Mission Highlight Cards */}
          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
            <Reveal direction="right" distance={20}>
              <div className="h-full rounded-3xl border border-[#E5E3DB] bg-[#F5F4EF] p-8 text-center sm:p-10 md:text-left">
                <p className="eyebrow-label text-[#0088E0]">Our Vision</p>
                <h3 className="mt-3 text-2xl font-bold text-[#0A2240]">
                  Built for a Smarter Tomorrow
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                  To be the trusted B2B benchmark for modern building access,
                  motorization, and architectural shading—making dependable
                  automation an effortless standard across commercial,
                  industrial, and residential projects.
                </p>
              </div>
            </Reveal>

            <Reveal direction="left" distance={20} delay={0.08}>
              <div className="h-full rounded-3xl border border-[#E5E3DB] bg-[#F5F4EF] p-8 text-center sm:p-10 md:text-left">
                <p className="eyebrow-label text-[#0088E0]">Our Mission</p>
                <h3 className="mt-3 text-2xl font-bold text-[#0A2240]">
                  Empowering B2B Partners with Reliable Hardware
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                  To deliver curated, high-reliability gate, shutter, curtain,
                  digital lock, and zipscreen automation backed by transparent
                  B2B pricing, honest technical guidance, and responsive service
                  from Kakkur, Calicut.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Numbered Principles */}
      <section className="border-t border-[#E5E3DB] bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <Reveal
            direction="up"
            className="mx-auto max-w-2xl text-center md:mx-0 md:text-left"
          >
            <h2 className="heading-section text-[#0A2240]">Our Principles</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Four commitments that guide how STRIV Automation selects products,
              supports trade partners, and delivers across B2B projects.
            </p>
          </Reveal>

          <div className="mt-14 divide-y divide-[#E5E3DB] border-t border-[#E5E3DB]">
            {PRINCIPLES.map((item, idx) => (
              <Reveal key={item.num} direction="up" delay={idx * 0.05}>
                <div className="grid grid-cols-1 gap-4 py-12 text-center md:grid-cols-12 md:gap-6 md:text-left">
                  <div className="md:col-span-2">
                    <span className="font-display text-sm font-bold tracking-widest text-[#0088E0]">
                      {item.num}
                    </span>
                  </div>
                  <div className="md:col-span-10">
                    <p className="eyebrow-label text-[#0088E0]">
                      {item.eyebrow}
                    </p>
                    <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#0A2240] sm:text-3xl">
                      {item.title}
                    </h3>
                    <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-600">
                      {item.body.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                    <p className="mt-5 text-sm font-semibold text-[#0A2240]">
                      {item.closing}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <QuoteSection
        eyebrow="START A B2B CONVERSATION"
        title="Work with STRIV Automation"
        sourcePage="/about"
      />
    </>
  );
}
