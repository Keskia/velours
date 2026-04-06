"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, User, Menu, X, Search } from "lucide-react";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Ventes", href: "#ventes" },
    { label: "Marques", href: "#marques" },
    { label: "Categories", href: "#categories" },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-white/80 backdrop-blur-xl border-b border-stone-200/50 shadow-[0_1px_20px_rgba(0,0,0,0.04)]"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-[1400px] mx-auto px-6 md:px-10">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a
              href="#"
              className="relative z-50"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              <span className="text-xl md:text-2xl tracking-[0.2em] font-medium text-stone-900">
                VELOURS
              </span>
            </a>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-10">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[13px] tracking-wide uppercase text-stone-500 hover:text-stone-900 transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-5">
              <button
                className="hidden md:block text-stone-500 hover:text-stone-900 transition-colors"
                aria-label="Rechercher"
              >
                <Search size={18} strokeWidth={1.5} />
              </button>
              <button
                className="hidden md:block text-stone-500 hover:text-stone-900 transition-colors"
                aria-label="Mon compte"
              >
                <User size={18} strokeWidth={1.5} />
              </button>
              <button
                className="relative text-stone-500 hover:text-stone-900 transition-colors"
                aria-label="Panier"
              >
                <ShoppingBag size={18} strokeWidth={1.5} />
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#881337] text-white text-[9px] flex items-center justify-center font-medium">
                  2
                </span>
              </button>

              {/* Mobile Hamburger */}
              <button
                className="lg:hidden text-stone-700"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Menu"
              >
                {mobileOpen ? (
                  <X size={22} strokeWidth={1.5} />
                ) : (
                  <Menu size={22} strokeWidth={1.5} />
                )}
              </button>
            </div>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 bg-[#FAF8F5]"
          >
            <div className="flex flex-col items-start justify-center h-full px-10 gap-8">
              {links.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: i * 0.08,
                    duration: 0.5,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={() => setMobileOpen(false)}
                  className="text-3xl font-light text-stone-800 tracking-tight"
                  style={{ fontFamily: "var(--font-display), serif" }}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex items-center gap-6 mt-8 pt-8 border-t border-stone-200 w-full"
              >
                <a
                  href="#"
                  className="text-sm tracking-wide uppercase text-stone-500"
                >
                  Mon compte
                </a>
                <a
                  href="#"
                  className="text-sm tracking-wide uppercase text-stone-500"
                >
                  Rechercher
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
