"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface BrandSale {
  brand: string;
  tagline: string;
  discount: string;
  productCount: number;
  endsIn: string;
  image: string;
}

const brandSales: BrandSale[] = [
  {
    brand: "Tom Ford",
    tagline: "Parfums & maquillage",
    discount: "Jusqu'a -60%",
    productCount: 42,
    endsIn: "2j 07h",
    image: "https://images.pexels.com/photos/8796322/pexels-photo-8796322.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    brand: "La Mer",
    tagline: "Soins visage & corps",
    discount: "Jusqu'a -35%",
    productCount: 28,
    endsIn: "3j 14h",
    image: "https://images.pexels.com/photos/10887975/pexels-photo-10887975.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    brand: "Byredo",
    tagline: "Parfums & bougies",
    discount: "Jusqu'a -40%",
    productCount: 35,
    endsIn: "1j 22h",
    image: "https://images.pexels.com/photos/30970928/pexels-photo-30970928.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    brand: "Diptyque",
    tagline: "Bougies & parfums d'interieur",
    discount: "Jusqu'a -45%",
    productCount: 51,
    endsIn: "4j 08h",
    image: "https://images.pexels.com/photos/12480609/pexels-photo-12480609.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    brand: "Charlotte Tilbury",
    tagline: "Maquillage & soins",
    discount: "Jusqu'a -50%",
    productCount: 67,
    endsIn: "2j 19h",
    image: "https://images.pexels.com/photos/7810603/pexels-photo-7810603.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    brand: "Augustinus Bader",
    tagline: "Soins premium",
    discount: "Jusqu'a -30%",
    productCount: 18,
    endsIn: "5j 03h",
    image: "https://images.pexels.com/photos/29044029/pexels-photo-29044029.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
];

function BrandCard({ sale, index }: { sale: BrandSale; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.a
      ref={ref}
      href="#"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group block"
    >
      {/* Image */}
      <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-stone-100 mb-5">
        <img
          src={sale.image}
          alt={sale.brand}
          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/50 via-stone-900/10 to-transparent" />

        {/* Overlay content */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <p className="text-[11px] tracking-[0.2em] uppercase text-white/70 mb-1.5">
            {sale.tagline}
          </p>
          <h3
            className="text-2xl md:text-3xl text-white tracking-tight mb-3"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            {sale.brand}
          </h3>
          <div className="flex items-center justify-between">
            <span className="text-sm text-white/90 font-medium">
              {sale.discount}
            </span>
            <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-400">
              <ArrowRight size={14} strokeWidth={1.5} className="text-white" />
            </span>
          </div>
        </div>
      </div>

      {/* Info below card */}
      <div className="flex items-center justify-between px-1">
        <span className="text-xs text-stone-400">
          {sale.productCount} produits
        </span>
        <span className="text-xs text-stone-400 font-mono tabular-nums">
          Termine dans {sale.endsIn}
        </span>
      </div>
    </motion.a>
  );
}

export function ProductGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <section id="ventes" className="py-20 md:py-28 bg-[#FAF8F5]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div ref={ref} className="mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-end justify-between"
          >
            <h2
              className="text-3xl md:text-4xl tracking-tighter text-stone-900"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              Ventes en cours
            </h2>
            <a
              href="#"
              className="hidden md:inline-flex items-center gap-2 text-sm text-stone-400 hover:text-stone-900 transition-colors"
            >
              Tout voir
              <ArrowRight size={14} strokeWidth={1.5} />
            </a>
          </motion.div>
        </div>

        {/* Brand Grid - clean 3 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
          {brandSales.map((sale, i) => (
            <BrandCard key={sale.brand} sale={sale} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
