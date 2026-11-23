import { Building2, FileSpreadsheet, Headphones, Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/sections/MotionPrimitives";

interface QuoteSectionProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  defaultSolution?: string;
  productName?: string;
  sourcePage?: string;
}

export function QuoteSection({
  eyebrow = "B2B CONSULTATION & QUOTES",
  title = "Partner with STRIV Automation on your next project",
  description = "Discuss gate automation, shutter motors, curtain motors, digital door locks, or zipscreen systems with our B2B team. Share your drawings or BOQ requirements for accurate product matching.",
  defaultSolution,
  productName,
  sourcePage,
}: QuoteSectionProps) {
  return (
    <section id="quote-form" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column */}
          <Reveal
            direction="right"
            distance={20}
            className="text-center lg:col-span-6 lg:text-left"
          >
            <p className="eyebrow-label text-[#0088E0]">{eyebrow}</p>
            <h2 className="heading-section mt-3 text-[#0A2240]">{title}</h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600 lg:mx-0">
              {description}
            </p>

            {/* 3 Feature Cards */}
            <StaggerContainer
              stagger={0.08}
              className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3"
            >
              {[
                {
                  icon: Building2,
                  title: "Dedicated B2B Desk",
                  desc: "Built for builders, architects, fabricators, and corporate teams.",
                },
                {
                  icon: FileSpreadsheet,
                  title: "Project Quotations",
                  desc: "Structured B2B pricing aligned with your site quantities & BOQ.",
                },
                {
                  icon: Headphones,
                  title: "Product Selection",
                  desc: "Guidance on matching drives and access hardware to site openings.",
                },
              ].map((feat) => {
                const Icon = feat.icon;
                return (
                  <StaggerItem key={feat.title}>
                    <div className="group flex h-full flex-col items-center rounded-2xl border border-transparent bg-[#F5F4EF] p-5 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0088E0]/25 hover:bg-white hover:shadow-md sm:items-start sm:text-left">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0088E0] shadow-xs transition-colors group-hover:bg-[#0088E0] group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="mt-4 text-sm font-bold text-[#0A2240]">
                        {feat.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {feat.desc}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            {/* Direct Contact Strip */}
            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E5E3DB] pt-8 sm:grid-cols-3">
              <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5F4EF] text-[#0088E0]">
                  <Phone className="h-4 w-4" />
                </div>
                <p className="mt-3 text-sm font-semibold text-[#0A2240]">
                  Call Sales Desk
                </p>
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="mt-1 block text-xs font-medium text-[#0088E0] hover:underline"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>

              <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5F4EF] text-[#0088E0]">
                  <Mail className="h-4 w-4" />
                </div>
                <p className="mt-3 text-sm font-semibold text-[#0A2240]">
                  Email BOQs
                </p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="mt-1 block break-words text-xs font-medium text-[#0088E0] hover:underline"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>

              <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5F4EF] text-[#0088E0]">
                  <MapPin className="h-4 w-4" />
                </div>
                <p className="mt-3 text-sm font-semibold text-[#0A2240]">
                  Location
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  {SITE_CONFIG.locationShort}, Kerala
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Column Dark Form Card */}
          <Reveal direction="left" distance={22} delay={0.1} className="lg:col-span-6">
            <EnquiryForm
              defaultSolution={defaultSolution}
              productName={productName}
              sourcePage={sourcePage}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
