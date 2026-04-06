import { Globe, Send } from "lucide-react";

const footerLinks = {
  "L'entreprise": ["A propos", "Carrieres", "Presse", "Partenariats"],
  "Aide & Contact": [
    "Centre d'aide",
    "Livraison & Retours",
    "Guide des tailles",
    "Nous contacter",
  ],
  Legal: [
    "Conditions generales",
    "Politique de confidentialite",
    "Cookies",
    "Mentions legales",
  ],
};

export function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-400 pt-16 pb-8">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10 md:gap-8 pb-12 border-b border-stone-800">
          {/* Brand */}
          <div>
            <span
              className="text-xl tracking-[0.2em] text-white block mb-4"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              VELOURS
            </span>
            <p className="text-sm leading-relaxed max-w-[32ch] mb-6">
              Ventes privees exclusives sur les plus grandes maisons de
              cosmetiques et parfums de luxe.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-9 h-9 rounded-full border border-stone-700 flex items-center justify-center hover:border-[#C5A47E] hover:text-[#C5A47E] transition-colors"
                aria-label="Instagram"
              >
                <Globe size={15} strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full border border-stone-700 flex items-center justify-center hover:border-[#C5A47E] hover:text-[#C5A47E] transition-colors"
                aria-label="Twitter"
              >
                <Send size={15} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs tracking-[0.15em] uppercase text-stone-500 font-medium mb-5">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-stone-400 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 gap-4">
          <p className="text-xs text-stone-600">
            2026 VELOURS. Tous droits reserves.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-xs text-stone-600">Visa</span>
            <span className="text-xs text-stone-600">Mastercard</span>
            <span className="text-xs text-stone-600">Apple Pay</span>
            <span className="text-xs text-stone-600">PayPal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
