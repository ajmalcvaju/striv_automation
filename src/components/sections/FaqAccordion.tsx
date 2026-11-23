"use client";

import { useState } from "react";
import { Plus, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaqItem } from "@/types";
import { cn } from "@/lib/utils";

interface FaqAccordionProps {
  items: FaqItem[];
  variant?: "minimal" | "pill";
}

export function FaqAccordion({ items, variant = "minimal" }: FaqAccordionProps) {
  const prefersReduced = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  if (variant === "pill") {
    return (
      <div className="space-y-3">
        {items.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className={cn(
                "overflow-hidden rounded-2xl border transition-colors duration-200",
                isOpen
                  ? "border-[#0088E0]/25 bg-[#F5F4EF]"
                  : "border-transparent bg-[#EFECE5] hover:bg-[#EAE7DE]"
              )}
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center gap-3 px-6 py-4 text-left text-[15px] font-semibold text-[#0A2240]"
              >
                <ChevronRight
                  className={cn(
                    "h-4 w-4 shrink-0 text-[#0088E0] transition-transform duration-300",
                    isOpen && "rotate-90"
                  )}
                />
                <span>{item.question}</span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 pl-13 text-sm leading-relaxed text-slate-700">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="divide-y divide-[#E5E3DB] border-t border-b border-[#E5E3DB]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="py-5">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="group flex w-full items-center justify-between gap-4 text-left"
            >
              <span className="text-base font-semibold text-[#0A2240] transition-colors group-hover:text-[#0088E0] sm:text-[17px]">
                {item.question}
              </span>
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F5F4EF] text-[#0088E0] transition-colors group-hover:bg-[#0088E0] group-hover:text-white">
                <Plus
                  className={cn(
                    "h-4 w-4 transition-transform duration-300",
                    isOpen && "rotate-45"
                  )}
                />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="mt-3 pr-8 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
