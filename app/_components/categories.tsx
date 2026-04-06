"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

const categories = [
  { name: "Parfums", count: 234 },
  { name: "Soins Visage", count: 187 },
  { name: "Maquillage", count: 312 },
  { name: "Corps & Bain", count: 156 },
  { name: "Cheveux", count: 98 },
];

export function Categories() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="categories" className="py-20 md:py-28 bg-[#FAF8F5]" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14"
        >
          <h2
            className="text-3xl md:text-4xl tracking-tighter text-stone-900"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Par categorie
          </h2>
        </motion.div>

        <div className="border-t border-stone-200">
          {categories.map((cat, i) => (
            <motion.a
              key={cat.name}
              href="#"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group flex items-center justify-between py-5 md:py-6 border-b border-stone-200 hover:pl-2 transition-all duration-300"
            >
              <div className="flex items-baseline gap-4">
                <h3
                  className="text-xl md:text-2xl tracking-tight text-stone-800 group-hover:text-[#881337] transition-colors"
                  style={{ fontFamily: "var(--font-display), serif" }}
                >
                  {cat.name}
                </h3>
                <span className="text-xs text-stone-300 font-mono tabular-nums">
                  {cat.count}
                </span>
              </div>
              <ArrowRight
                size={16}
                strokeWidth={1.5}
                className="text-stone-300 group-hover:text-[#881337] transition-all group-hover:translate-x-1"
              />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
