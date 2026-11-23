import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/sections/MotionPrimitives";

export function CompatibilityBanner() {
  return (
    <section className="bg-white py-16 lg:py-22">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal direction="up" distance={20}>
          <div className="relative overflow-hidden rounded-3xl border border-[#E5E3DB] bg-[#F5F4EF] p-8 sm:p-12 lg:p-14">
            <div className="grid grid-cols-1 items-center gap-10 text-center lg:grid-cols-12 lg:text-left">
              <div className="lg:col-span-5">
                <p className="eyebrow-label text-[#0088E0]">
                  B2B Engineering Standards
                </p>
                <h2 className="heading-section mt-3 text-[#0A2240]">
                  One B2B partner. Complete access &amp; automation.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Every product line from STRIV Automation is selected for
                  architectural precision, commercial durability, and smooth
                  integration across your project timeline.
                </p>
              </div>

              <StaggerContainer
                stagger={0.09}
                className="divide-y divide-[#DFDCD2] border-t border-b border-[#DFDCD2] lg:col-span-7"
              >
                <StaggerItem className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-4">
                  <p className="text-sm font-bold text-[#0088E0] sm:col-span-4">
                    Core Product Lines
                  </p>
                  <p className="text-sm leading-relaxed text-slate-700 sm:col-span-8">
                    Gate Automation (Sliding, Swing, Roller), Shutter Motors,
                    Curtain Motors, Digital Door Locks, and Zipscreen Automation.
                  </p>
                </StaggerItem>

                <StaggerItem className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-4">
                  <p className="text-sm font-bold text-[#0088E0] sm:col-span-4">
                    Project Sectors
                  </p>
                  <p className="text-sm leading-relaxed text-slate-700 sm:col-span-8">
                    Builders, real estate developers, architects, commercial
                    showrooms, hospitality properties, industrial bays, and
                    fabricators.
                  </p>
                </StaggerItem>

                <StaggerItem className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-4">
                  <p className="text-sm font-bold text-[#0088E0] sm:col-span-4">
                    B2B Trade Desk
                  </p>
                  <p className="text-sm leading-relaxed text-slate-700 sm:col-span-8">
                    Direct consultation from Kakkur, Calicut for product matching,
                    BOQ quotations, and coordinated site supply.{" "}
                    <Link
                      href="/contact#quote-form"
                      className="group inline-flex items-center gap-0.5 font-semibold text-[#0A2240] underline underline-offset-4 transition-colors hover:text-[#0088E0]"
                    >
                      Request a quote
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </p>
                </StaggerItem>
              </StaggerContainer>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
