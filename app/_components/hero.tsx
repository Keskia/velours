"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative bg-[#FAF8F5] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pt-32 md:pt-44 pb-20 md:pb-32">
        <div className="max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-6xl xl:text-[5.5rem] tracking-tighter leading-[0.95] text-stone-900 mb-8"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Ventes privees
            <br />
            cosmetiques &{" "}
            <span className="italic text-[#881337]">parfums</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg md:text-xl text-stone-400 leading-relaxed max-w-[45ch] mb-12"
          >
            Les plus grandes maisons a prix reduit.
            <br className="hidden md:block" />
            Sur invitation uniquement.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <a
              href="#ventes"
              className="group inline-flex items-center gap-3 text-sm tracking-wide uppercase text-stone-900 border-b border-stone-900 pb-1 hover:border-[#881337] hover:text-[#881337] transition-colors"
            >
              Voir les ventes en cours
              <ArrowRight
                size={15}
                strokeWidth={1.5}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
