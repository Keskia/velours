"use client";

import { motion } from "framer-motion";

const brands = [
  "Tom Ford",
  "La Mer",
  "Byredo",
  "Diptyque",
  "Augustinus Bader",
  "Charlotte Tilbury",
  "Aesop",
  "Le Labo",
  "Drunk Elephant",
  "Hourglass",
  "Maison Francis Kurkdjian",
  "Jo Malone",
  "Susanne Kaufmann",
  "Tata Harper",
];

export function BrandMarquee() {
  return (
    <section id="marques" className="py-16 bg-[#FAF8F5] overflow-hidden border-y border-stone-200/60">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 mb-10">
        <span className="text-[11px] tracking-[0.25em] uppercase text-[#C5A47E] font-medium">
          Nos maisons partenaires
        </span>
      </div>

      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#FAF8F5] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#FAF8F5] to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex items-center gap-16 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 35,
              ease: "linear",
            },
          }}
        >
          {[...brands, ...brands].map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              className="text-2xl md:text-3xl tracking-tight text-stone-300 hover:text-stone-800 transition-colors duration-500 cursor-default select-none"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              {brand}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
