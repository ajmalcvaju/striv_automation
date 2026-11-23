"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { SplitText } from "@/components/sections/MotionPrimitives";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  image: string;
  imageAlt: string;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function PageHero({
  title,
  subtitle,
  eyebrow,
  image,
  imageAlt,
}: PageHeroProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative flex min-h-[48vh] w-full items-end overflow-hidden bg-[#060E1B] pt-28 pb-14 sm:min-h-[54vh] sm:pb-16">
      <motion.div
        initial={prefersReduced ? false : { scale: 1.08, opacity: 0.35 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.0, ease: EASE }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          quality={88}
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#060E1B]/92 via-[#060E1B]/55 to-[#060E1B]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "96px 96px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-5 text-center lg:flex-row lg:items-end lg:gap-6 lg:text-left">
          <div>
            {eyebrow && (
              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="eyebrow-label text-[#7DD3FC]"
              >
                {eyebrow}
              </motion.p>
            )}
            <SplitText
              text={title}
              as="h1"
              immediate
              delay={0.08}
              className="heading-page mt-2.5 text-white"
            />
          </div>
          {subtitle && (
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: EASE }}
              className="mx-auto max-w-md text-sm leading-relaxed text-slate-200 sm:text-base lg:mx-0"
            >
              {subtitle}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}
