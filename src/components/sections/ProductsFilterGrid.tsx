"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Product } from "@/types";
import { cn } from "@/lib/utils";

interface ProductsFilterGridProps {
  products: Product[];
}

export function ProductsFilterGrid({ products }: ProductsFilterGridProps) {
  const prefersReduced = useReducedMotion();

  const categories = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => set.add(p.category));
    return ["All", ...Array.from(set)];
  }, [products]);

  const [selected, setSelected] = useState("All");

  const filtered = useMemo(() => {
    if (selected === "All") return products;
    return products.filter((p) => p.category === selected);
  }, [products, selected]);

  return (
    <div>
      {/* Animated Sliding Tab Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
        {categories.map((cat) => {
          const isActive = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={cn(
                "relative rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
                isActive
                  ? "text-white"
                  : "bg-[#F5F4EF] text-slate-700 hover:bg-[#EAE7DC] hover:text-[#0A2240]"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="product-filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 -z-0 rounded-full bg-[#0A2240] shadow-xs"
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Product Grid */}
      <motion.div
        layout={!prefersReduced}
        className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((product, idx) => (
            <motion.div
              key={product.id}
              layout={!prefersReduced}
              initial={prefersReduced ? false : { opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link
                href={`/products/${product.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#EAE8E0] bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0088E0]/40 hover:shadow-[0_24px_60px_rgba(10,34,64,0.10)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F5F4EF]">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0A2240]/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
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
                      {product.variants.map((v) => (
                        <span
                          key={v}
                          className="rounded-full bg-[#F5F4EF] px-2.5 py-1 text-[11px] font-medium text-slate-700 transition-colors group-hover:bg-[#0088E0]/8 group-hover:text-[#0A2240]"
                        >
                          {v}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
