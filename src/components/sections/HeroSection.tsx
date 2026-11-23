"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { MagneticButton, SplitText } from "@/components/sections/MotionPrimitives";

interface HeroSectionProps {
  eyebrow: string;
  title: string;
  subtitle: string;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroSection({ eyebrow, title, subtitle }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Subtle GPU-only parallax & fade as user scrolls past the hero
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[94vh] w-full flex-col justify-end overflow-hidden bg-[#060E1B] pt-28 pb-12 sm:pb-16 lg:min-h-[96vh] lg:pb-20"
    >
      {/* 1. Cinematic Background Image Reveal + Subtle Parallax */}
      <motion.div
        initial={prefersReduced ? false : { scale: 1.1, opacity: 0.25 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.25, ease: EASE }}
        style={prefersReduced ? undefined : { y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src="/images/hero-gate.jpg"
          alt="Automated architectural sliding gate at a modern commercial estate by STRIV Automation"
          fill
          priority
          quality={92}
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* 2. Layered Architectural Scrim & Subtle Cobalt Ambient Depth */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#060E1B] via-[#060E1B]/52 to-[#060E1B]/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#060E1B]/88 via-[#060E1B]/40 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-[#0088E0]/15 blur-[120px]"
      />
      {/* Subtle architectural precision hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "96px 96px",
        }}
      />

      {/* 3. Precision Architectural Hardware Callouts (Desktop Only) */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.75, ease: EASE }}
          className="absolute right-[19%] top-[33%] flex items-center gap-2.5"
        >
          <span className="relative flex h-3 w-3 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#38BDF8] opacity-50" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#38BDF8]" />
          </span>
          <span className="h-px w-12 bg-gradient-to-r from-[#38BDF8]/80 to-white/40" />
          <span className="rounded-full bg-[#071120]/70 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.08em] text-white/95 backdrop-blur-md ring-1 ring-white/15">
            SLIDING · SWING · ROLLER GATES
          </span>
        </motion.div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.95, ease: EASE }}
          className="absolute right-[9%] bottom-[30%] flex items-center gap-2.5"
        >
          <span className="relative flex h-3 w-3 items-center justify-center">
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#38BDF8] ring-4 ring-[#38BDF8]/25" />
          </span>
          <span className="h-px w-10 bg-gradient-to-r from-[#38BDF8]/80 to-white/40" />
          <span className="rounded-full bg-[#071120]/70 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.08em] text-white/95 backdrop-blur-md ring-1 ring-white/15">
            SHUTTER · CURTAIN · ZIPSCREEN · LOCKS
          </span>
        </motion.div>
      </div>

      {/* 4. Hero Foreground Composition */}
      <motion.div
        style={prefersReduced ? undefined : { y: contentY }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8"
      >
        <div className="mx-auto max-w-3xl text-center lg:mx-0 lg:text-left">
          {/* Eyebrow */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15, ease: EASE }}
            className="flex justify-center lg:justify-start"
          >
            <p className="inline-flex items-center gap-2.5 rounded-full bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7DD3FC] backdrop-blur-md ring-1 ring-white/15">
              <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
              {eyebrow}
            </p>
          </motion.div>

          {/* Word-by-word masked Sora Display Headline */}
          <SplitText
            text={title}
            as="h1"
            immediate
            delay={0.18}
            stagger={0.045}
            className="heading-hero mt-6 text-white"
          />

          {/* Supporting B2B Value Proposition */}
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.55, ease: EASE }}
            className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-slate-200/95 sm:mt-6 sm:text-lg lg:mx-0"
          >
            {subtitle}
          </motion.p>

          {/* Staggered Magnetic CTA Buttons */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.72, ease: EASE }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <MagneticButton strength={0.2}>
              <Link
                href="/solutions"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#0088E0] px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(0,136,224,0.35)] transition-all hover:bg-[#0073BE] active:scale-[0.98]"
              >
                <span>Explore Solutions</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </MagneticButton>

            <MagneticButton strength={0.18}>
              <Link
                href="/contact#quote-form"
                className="group inline-flex items-center gap-2 rounded-full bg-white/10 px-7 py-4 text-sm font-semibold text-white backdrop-blur-md ring-1 ring-white/25 transition-all hover:bg-white hover:text-[#0A2240]"
              >
                <span>Request a Quote</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </MagneticButton>
          </motion.div>
        </div>

        {/* 5. Bottom Architectural Bar + Animated Scroll Indicator */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.95 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-6 border-t border-white/12 pt-6 lg:mt-16 lg:justify-between"
        >
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium tracking-wide text-slate-300 lg:justify-start lg:gap-x-8">
            <span className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-[#38BDF8]" />
              Gate Automation
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-[#38BDF8]" />
              Shutter Motors
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-[#38BDF8]" />
              Curtain Motors
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-[#38BDF8]" />
              Digital Door Locks
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-[#38BDF8]" />
              Zipscreen Automation
            </span>
          </div>

          {/* Continuous Subtle Scroll Indicator */}
          <a
            href="#pillars"
            aria-label="Scroll to explore"
            className="hidden items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300 transition-colors hover:text-white sm:inline-flex"
          >
            <span>Scroll</span>
            <motion.span
              animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/20"
            >
              <ChevronDown className="h-3.5 w-3.5 text-[#38BDF8]" />
            </motion.span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
