"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

export function Newsletter() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section className="py-20 md:py-28 bg-[#FAF8F5]" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl"
        >
          <h2
            className="text-3xl md:text-4xl tracking-tighter text-stone-900 mb-4"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Rejoignez le cercle
          </h2>
          <p className="text-base text-stone-400 leading-relaxed mb-8">
            Recevez un acces anticipe aux ventes privees
            et des offres reservees a nos membres.
          </p>

          {!submitted ? (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Adresse email
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="votre@email.com"
                required
                className="flex-1 px-5 py-3.5 bg-white border border-stone-200 rounded-lg text-sm text-stone-800 placeholder:text-stone-300 focus:outline-none focus:border-stone-400 transition-colors"
              />
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 bg-stone-900 text-white px-6 py-3.5 text-sm tracking-wide rounded-lg hover:bg-[#881337] transition-colors active:scale-[0.98]"
              >
                S&apos;inscrire
                <ArrowRight
                  size={14}
                  strokeWidth={1.5}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
              className="inline-flex items-center gap-3 text-sm text-stone-600"
            >
              <Check size={16} strokeWidth={2} className="text-emerald-600" />
              Bienvenue. Verifiez votre boite mail.
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
