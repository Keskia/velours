"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Flame } from "lucide-react";

function useCountdown(targetMs: number) {
  const [time, setTime] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, targetMs - Date.now());
      setTime({
        hours: Math.floor(diff / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetMs]);

  return time;
}

const pad = (n: number) => String(n).padStart(2, "0");

const saleProducts = [
  {
    brand: "Maison Francis Kurkdjian",
    name: "Baccarat Rouge 540 EDP 70ml",
    originalPrice: 315,
    salePrice: 189,
    image: "https://picsum.photos/seed/mfk-br540/500/600",
  },
  {
    brand: "Le Labo",
    name: "Santal 33 Eau de Parfum 100ml",
    originalPrice: 225,
    salePrice: 146,
    image: "https://picsum.photos/seed/lelabo-santal/500/600",
  },
  {
    brand: "Drunk Elephant",
    name: "Protini Polypeptide Cream 50ml",
    originalPrice: 68,
    salePrice: 41,
    image: "https://picsum.photos/seed/de-protini/500/600",
  },
];

export function SaleCountdown() {
  const targetMs = useMemo(() => Date.now() + 5 * 3600000 + 23 * 60000, []);
  const { hours, minutes, seconds } = useCountdown(targetMs);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-20 md:py-28 bg-stone-900" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase text-[#C5A47E] font-medium mb-3">
              <Flame size={12} strokeWidth={1.5} />
              Vente flash
            </span>
            <h2
              className="text-3xl md:text-5xl tracking-tighter text-white"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              Se termine bientot
            </h2>
          </motion.div>

          {/* Timer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3"
          >
            {[
              { value: hours, label: "heures" },
              { value: minutes, label: "min" },
              { value: seconds, label: "sec" },
            ].map((unit, i) => (
              <div key={unit.label} className="flex items-center gap-3">
                <div className="text-center">
                  <span className="block text-3xl md:text-4xl font-mono tabular-nums text-white tracking-tight">
                    {pad(unit.value)}
                  </span>
                  <span className="text-[10px] tracking-[0.15em] uppercase text-stone-500">
                    {unit.label}
                  </span>
                </div>
                {i < 2 && (
                  <span className="text-2xl text-stone-600 -mt-4">:</span>
                )}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Products Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {saleProducts.map((product, i) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.2 + i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative bg-stone-800/50 rounded-2xl overflow-hidden border border-stone-700/30"
            >
              <div className="grid grid-cols-[1fr_1.2fr] items-center">
                {/* Image */}
                <div className="aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={`${product.brand} ${product.name}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                {/* Info */}
                <div className="p-5 md:p-6">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#C5A47E] font-medium mb-2">
                    {product.brand}
                  </p>
                  <h3 className="text-sm text-stone-200 leading-snug mb-4 line-clamp-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-lg font-medium text-white">
                      {product.salePrice}&euro;
                    </span>
                    <span className="text-xs text-stone-500 line-through">
                      {product.originalPrice}&euro;
                    </span>
                    <span className="text-[10px] bg-[#881337] text-white px-2 py-0.5 rounded-full">
                      -
                      {Math.round(
                        ((product.originalPrice - product.salePrice) /
                          product.originalPrice) *
                          100
                      )}
                      %
                    </span>
                  </div>
                  <button className="inline-flex items-center gap-2 text-xs tracking-wide uppercase text-stone-400 hover:text-white transition-colors group/btn">
                    Voir le produit
                    <ArrowRight
                      size={12}
                      strokeWidth={1.5}
                      className="transition-transform group-hover/btn:translate-x-1"
                    />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
