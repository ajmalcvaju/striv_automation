"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight, Phone, MapPin } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/config/site";
import { StrivLogo } from "@/components/brand/StrivLogo";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";
import { MagneticButton } from "@/components/sections/MotionPrimitives";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const hasDarkHero =
    pathname === "/" ||
    pathname === "/about" ||
    pathname === "/solutions" ||
    pathname === "/products" ||
    pathname === "/industries" ||
    pathname === "/projects" ||
    pathname === "/faqs" ||
    pathname === "/contact";

  useEffect(() => {
    const onScroll = () => {
      if (!hasDarkHero) {
        setScrolled(window.scrollY > 40);
        return;
      }
      const heroEl = document.querySelector("main section");
      const heroHeight = heroEl
        ? heroEl.getBoundingClientRect().height
        : window.innerHeight * 0.8;
      setScrolled(window.scrollY >= Math.max(heroHeight - 88, 120));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [hasDarkHero, pathname]);

  // Lock body scroll & support Escape key while mobile menu is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const useLightText = hasDarkHero && !scrolled;

  return (
    <>
      <motion.header
        initial={prefersReduced ? false : { y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 transition-all duration-300"
      >
        <div
          className={cn(
            "mx-auto max-w-7xl px-4 transition-all duration-300 sm:px-6 lg:px-8",
            scrolled ? "pt-3" : "pt-4 lg:pt-5"
          )}
        >
          {/* Mobile Unified Header (< lg): transparent over hero, solid white background after hero */}
          <div
            className={cn(
              "flex items-center justify-between rounded-full py-2 pl-4 pr-2.5 transition-all duration-300 lg:hidden",
              useLightText
                ? "bg-transparent shadow-none ring-0"
                : "bg-white shadow-[0_10px_32px_rgba(6,14,27,0.12)] ring-1 ring-slate-200/90"
            )}
          >
            <Link
              href="/"
              aria-label="STRIV Automation Home"
              className="inline-flex items-center"
            >
              <StrivLogo variant={useLightText ? "light" : "dark"} compact />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-full transition-all active:scale-95",
                useLightText
                  ? "bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-md"
                  : "bg-[#0A2240] text-white"
              )}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>

          {/* Desktop Split Floating Pill Header (>= lg) */}
          <div className="hidden items-center justify-between lg:flex">
            <Link
              href="/"
              aria-label="STRIV Automation Home"
              className={cn(
                "inline-flex items-center rounded-full bg-white/95 px-4 py-2 backdrop-blur-md transition-all duration-300 hover:scale-[1.01]",
                scrolled
                  ? "shadow-[0_8px_30px_rgba(10,34,64,0.10)] ring-1 ring-slate-200/80"
                  : "shadow-[0_8px_28px_rgba(6,14,27,0.22)] ring-1 ring-white/40"
              )}
            >
              <StrivLogo variant="dark" compact />
            </Link>

            <nav
              aria-label="Primary navigation"
              className={cn(
                "flex items-center gap-0.5 rounded-full px-2 py-1.5 transition-all duration-300",
                scrolled
                  ? "bg-white/95 shadow-[0_8px_30px_rgba(10,34,64,0.09)] ring-1 ring-slate-200/80 backdrop-blur-md"
                  : useLightText
                    ? "bg-[#071120]/40 ring-1 ring-white/15 backdrop-blur-md"
                    : "bg-white/95 shadow-sm ring-1 ring-slate-200/80"
              )}
            >
              {SITE_CONFIG.navLinks.map((item) => {
                const isActive =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "group relative rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-colors",
                      useLightText
                        ? isActive
                          ? "text-white font-semibold"
                          : "text-white/85 hover:text-white"
                        : isActive
                          ? "text-[#0A2240] font-semibold"
                          : "text-slate-700 hover:text-[#0A2240]"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className={cn(
                          "absolute inset-0 -z-10 rounded-full",
                          useLightText ? "bg-white/16" : "bg-[#0A2240]/8"
                        )}
                      />
                    )}
                    <span className="relative">
                      {item.label}
                      {!isActive && (
                        <span
                          aria-hidden="true"
                          className={cn(
                            "absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 transition-transform duration-200 group-hover:scale-x-100",
                            useLightText ? "bg-[#38BDF8]" : "bg-[#0088E0]"
                          )}
                        />
                      )}
                    </span>
                  </Link>
                );
              })}

              <MagneticButton className="ml-2" strength={0.18}>
                <Link
                  href="/contact#quote-form"
                  className="group inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0088E0] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-sm transition-all hover:bg-[#0073BE] active:scale-[0.98]"
                >
                  <span>Request a Quote</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </MagneticButton>
            </nav>
          </div>
        </div>
      </motion.header>

      {/* Full-Height Premium Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[60] lg:hidden">
            {/* Frosted Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-[#060E1B]/65 backdrop-blur-sm"
            />

            {/* Slide-Over Panel */}
            <motion.div
              initial={prefersReduced ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={prefersReduced ? undefined : { x: "100%" }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="relative ml-auto flex h-[100dvh] w-full max-w-[340px] flex-col bg-white shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-[#EAE8E0] px-5 py-4">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  aria-label="STRIV Automation Home"
                >
                  <StrivLogo variant="dark" compact />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F4EF] text-[#0A2240] transition-colors hover:bg-[#0A2240] hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Scrollable Navigation Links */}
              <nav
                aria-label="Mobile navigation"
                className="flex-1 overflow-y-auto px-5 py-4"
              >
                <p className="eyebrow-label mb-3 px-2 text-slate-400">
                  Navigation
                </p>
                <div className="divide-y divide-[#F1EFE9]">
                  {SITE_CONFIG.navLinks.map((item, idx) => {
                    const isActive =
                      pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);
                    return (
                      <motion.div
                        key={item.href}
                        initial={prefersReduced ? false : { opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: 0.06 + idx * 0.035,
                          duration: 0.28,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            "flex items-center justify-between rounded-xl px-2 py-3.5 transition-colors",
                            isActive
                              ? "text-[#0088E0]"
                              : "text-[#0A2240] hover:text-[#0088E0]"
                          )}
                        >
                          <span className="flex items-center gap-3">
                            <span className="font-display text-[11px] font-bold tracking-wider text-slate-400">
                              0{idx + 1}
                            </span>
                            <span className="font-display text-[17px] font-semibold">
                              {item.label}
                            </span>
                          </span>
                          <ArrowUpRight
                            className={cn(
                              "h-4 w-4",
                              isActive ? "text-[#0088E0]" : "text-slate-300"
                            )}
                          />
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </nav>

              {/* Fixed Bottom CTA & Direct B2B Actions */}
              <div className="border-t border-[#EAE8E0] bg-[#FAF9F6] p-5">
                <Link
                  href="/contact#quote-form"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0088E0] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0073BE]"
                >
                  <span>Request a Quote</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <a
                    href={`tel:${SITE_CONFIG.phone}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#E2DFD6] bg-white px-3 py-2.5 text-xs font-semibold text-[#0A2240] transition-colors hover:border-[#0088E0]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#0088E0]" />
                    <span>Call Desk</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#25D366] px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1EBE5D]"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5 fill-white text-white" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                <p className="mt-3.5 flex items-center justify-center gap-1.5 text-[11px] font-medium text-slate-500">
                  <MapPin className="h-3 w-3 text-[#0088E0]" />
                  <span>
                    {SITE_CONFIG.locationShort} · {SITE_CONFIG.phoneDisplay}
                  </span>
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
