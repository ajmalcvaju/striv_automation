import Link from "next/link";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { StrivLogo } from "@/components/brand/StrivLogo";
import { Reveal } from "@/components/sections/MotionPrimitives";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5E3DB] bg-[#F5F4EF] text-slate-800">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <Reveal direction="up" distance={18}>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Brand Column */}
            <div className="lg:col-span-4">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0A2240] sm:text-[26px]">
                Engineering reliable access &amp; automation for modern spaces
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
                STRIV Automation supplies B2B automation and access products—Gate
                Automation, Shutter Motors, Curtain Motors, Digital Door Locks,
                and Zipscreen Automation—built for a smarter tomorrow.
              </p>

              <div className="mt-6 space-y-2.5 text-sm text-slate-700">
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="group flex items-center gap-2.5 transition-colors hover:text-[#0088E0]"
                >
                  <Phone className="h-4 w-4 text-[#0088E0] transition-transform duration-200 group-hover:scale-110" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="group flex items-center gap-2.5 transition-colors hover:text-[#0088E0]"
                >
                  <Mail className="h-4 w-4 text-[#0088E0] transition-transform duration-200 group-hover:scale-110" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-[#0088E0]" />
                  <span>{SITE_CONFIG.location}</span>
                </div>
              </div>

              <div className="mt-8">
                <StrivLogo variant="dark" />
              </div>
            </div>

            {/* Right Link Columns */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8 lg:pl-8">
              <div>
                <h3 className="eyebrow-label text-[#0A2240]">Navigation</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                  {[
                    { label: "Home", href: "/" },
                    { label: "About Us", href: "/about" },
                    { label: "Solutions", href: "/solutions" },
                    { label: "Products", href: "/products" },
                    { label: "Industries", href: "/industries" },
                    { label: "Projects", href: "/projects" },
                    { label: "FAQs", href: "/faqs" },
                    { label: "Contact", href: "/contact" },
                  ].map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="group inline-flex items-center gap-1 transition-colors hover:text-[#0088E0]"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="eyebrow-label text-[#0A2240]">Products</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                  {[
                    { label: "All Products", href: "/products" },
                    { label: "Gate Automation", href: "/products/gate-automation" },
                    { label: "Shutter Motors", href: "/products/shutter-motors" },
                    { label: "Curtain Motors", href: "/products/curtain-motors" },
                    { label: "Digital Door Locks", href: "/products/digital-door-locks" },
                    { label: "Zipscreen Automation", href: "/products/zipscreen-automation" },
                  ].map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="group inline-flex items-center gap-1 transition-colors hover:text-[#0088E0]"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="eyebrow-label text-[#0A2240]">Solutions</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                  {[
                    { label: "All Solutions", href: "/solutions" },
                    { label: "Perimeter & Gate Access", href: "/solutions/perimeter-gate-access" },
                    { label: "Commercial Shutters", href: "/solutions/commercial-shutter-automation" },
                    { label: "Curtains & Zipscreens", href: "/solutions/architectural-shading-curtains" },
                    { label: "Digital Door Access", href: "/solutions/smart-door-access-systems" },
                  ].map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="group inline-flex items-center gap-1 transition-colors hover:text-[#0088E0]"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="eyebrow-label text-[#0A2240]">Industries</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                  {[
                    "Builders & Developers",
                    "Architects & Interiors",
                    "Commercial & Retail",
                    "Hospitality & Resorts",
                    "Industrial & Warehouses",
                    "Dealers & Integrators",
                  ].map((label) => (
                    <li key={label}>
                      <Link
                        href="/industries"
                        className="group inline-flex items-center gap-1 transition-colors hover:text-[#0088E0]"
                      >
                        <span>{label}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#E2DFD6] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
            <p>
              © {year} {SITE_CONFIG.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link href="/contact" className="transition-colors hover:text-[#0A2240]">
                B2B Enquiries
              </Link>
              <Link href="/admin" className="transition-colors hover:text-[#0A2240]">
                Admin Portal
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
