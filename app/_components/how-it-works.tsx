"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { UserPlus, Tag, ShoppingBag, Truck } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Inscription gratuite",
    description:
      "Creez votre compte en quelques secondes et rejoignez notre communaute de passionnes.",
    number: "01",
  },
  {
    icon: Tag,
    title: "Recevez les invitations",
    description:
      "Soyez alerte des nouvelles ventes privees directement dans votre boite mail.",
    number: "02",
  },
  {
    icon: ShoppingBag,
    title: "Shoppez a prix reduit",
    description:
      "Profitez de reductions exclusives sur vos marques preferees pendant la duree limitee.",
    number: "03",
  },
  {
    icon: Truck,
    title: "Livraison soignee",
    description:
      "Recevez vos produits dans un emballage premium sous 5 a 10 jours ouvrables.",
    number: "04",
  },
];

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="fonctionnement"
      className="py-20 md:py-28 bg-[#FAF8F5]"
      ref={ref}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="text-[11px] tracking-[0.25em] uppercase text-[#C5A47E] font-medium mb-3 block">
            Simple et exclusif
          </span>
          <h2
            className="text-3xl md:text-5xl tracking-tighter text-stone-900 mx-auto"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Comment ca marche
          </h2>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative group"
            >
              {/* Connector line (desktop only) */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[calc(50%+2rem)] right-0 h-px bg-stone-200">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-stone-300" />
                </div>
              )}

              <div className="text-center lg:text-left">
                {/* Number + Icon */}
                <div className="relative inline-flex items-center justify-center w-16 h-16 mb-6">
                  <span className="absolute -top-1 -right-1 text-[10px] tracking-wider font-mono text-[#C5A47E]">
                    {step.number}
                  </span>
                  <div className="w-14 h-14 rounded-2xl bg-white border border-stone-200/80 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] flex items-center justify-center transition-all duration-500 group-hover:border-[#C5A47E]/30 group-hover:shadow-[0_4px_20px_-4px_rgba(197,164,126,0.15)]">
                    <step.icon
                      size={20}
                      strokeWidth={1.5}
                      className="text-stone-600 group-hover:text-[#881337] transition-colors duration-500"
                    />
                  </div>
                </div>

                <h3 className="text-base font-medium text-stone-800 mb-2 tracking-tight">
                  {step.title}
                </h3>
                <p className="text-sm text-stone-500 leading-relaxed max-w-[28ch] mx-auto lg:mx-0">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
