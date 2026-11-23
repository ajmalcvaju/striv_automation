import { Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";
import { PageHero } from "@/components/sections/PageHero";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/config/site";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Contact Us | Request a B2B Quotation",
  description:
    "Contact STRIV Automation in Kakkur, Calicut for B2B enquiries on Gate Automation, Shutter Motors, Curtain Motors, Digital Door Locks, and Zipscreen Automation. Call +91 96333 43488.",
  path: "/contact",
  image: "/images/about-architecture.jpg",
});

export default function ContactPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact" },
  ]);

  const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    SITE_CONFIG.mapsQuery
  )}&output=embed`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <PageHero
        eyebrow="B2B Enquiries"
        title="Contact Us"
        subtitle="Connect with STRIV Automation in Kakkur, Calicut for project consultations, product selection, and B2B quotations."
        image="/images/about-architecture.jpg"
        imageAlt="Contact STRIV Automation B2B office"
      />

      {/* Direct Contact Cards + Location Map */}
      <section className="border-b border-[#E5E3DB] bg-[#F5F4EF] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={`tel:${SITE_CONFIG.phone}`}
              className="flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-xs ring-1 ring-[#E5E3DB] transition-all hover:-translate-y-0.5 hover:shadow-md sm:items-start sm:text-left"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5F4EF] text-[#0088E0]">
                <Phone className="h-5 w-5" />
              </span>
              <h2 className="mt-4 text-sm font-bold text-[#0A2240]">Phone</h2>
              <p className="mt-1 text-sm font-medium text-[#0088E0]">
                {SITE_CONFIG.phoneDisplay}
              </p>
              <p className="mt-1 text-xs text-slate-500">Direct B2B Sales Desk</p>
            </a>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-xs ring-1 ring-[#E5E3DB] transition-all hover:-translate-y-0.5 hover:shadow-md sm:items-start sm:text-left"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#25D366] text-white">
                <WhatsAppIcon className="h-5 w-5 fill-white text-white" />
              </span>
              <h2 className="mt-4 text-sm font-bold text-[#0A2240]">
                WhatsApp
              </h2>
              <p className="mt-1 text-sm font-medium text-[#0088E0]">
                Chat on WhatsApp →
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Share drawings or quick queries
              </p>
            </a>

            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-xs ring-1 ring-[#E5E3DB] transition-all hover:-translate-y-0.5 hover:shadow-md sm:items-start sm:text-left"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5F4EF] text-[#0088E0]">
                <Mail className="h-5 w-5" />
              </span>
              <h2 className="mt-4 text-sm font-bold text-[#0A2240]">Email</h2>
              <p className="mt-1 break-words text-xs font-medium text-[#0088E0] sm:text-[13px]">
                {SITE_CONFIG.email}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Send BOQs &amp; tender specs
              </p>
            </a>

            <div className="flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-xs ring-1 ring-[#E5E3DB] sm:items-start sm:text-left">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5F4EF] text-[#0088E0]">
                <MapPin className="h-5 w-5" />
              </span>
              <h2 className="mt-4 text-sm font-bold text-[#0A2240]">
                Location
              </h2>
              <p className="mt-1 text-sm font-medium text-slate-800">
                {SITE_CONFIG.locationShort}
              </p>
              <p className="mt-1 text-xs text-slate-500">Kerala, India</p>
            </div>
          </div>

          {/* Google Maps Embed for Kakkur, Calicut */}
          <div className="mt-10 overflow-hidden rounded-3xl border border-[#E5E3DB] bg-white shadow-xs">
            <iframe
              title="STRIV Automation Location — Kakkur, Calicut"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[320px] w-full border-0 sm:h-[380px]"
            />
          </div>
        </div>
      </section>

      <QuoteSection
        eyebrow="SEND YOUR PROJECT ENQUIRY"
        title="Request a tailored B2B quote"
        description="Fill in your company and project details below. Every enquiry is logged directly into our B2B system for prompt follow-up."
        sourcePage="/contact"
      />
    </>
  );
}
