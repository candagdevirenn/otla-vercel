import { Instagram, Phone, MapPin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12 md:py-16 pb-24 md:pb-16">
      <div className="container-elegant">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10 md:gap-12 mb-10 md:mb-12">
          <div>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="font-display text-2xl font-semibold">Çotla</span>
              <span className="font-display italic text-accent">Cafe Garden</span>
            </div>
            <p className="text-background/60 text-sm leading-relaxed max-w-xs">
              Beylikdüzü'nün kalbinde, şehrin içinde saklı bir bahçe. Premium
              kahve, butik tatlılar ve huzur dolu anlar için buluşma noktanız.
            </p>
          </div>

          <div>
            <span className="eyebrow text-accent">Keşfet</span>
            <ul className="mt-5 space-y-3">
              {[
                { href: "#hakkimizda", label: "Hakkımızda" },
                { href: "#menu", label: "Menü" },
                { href: "#galeri", label: "Galeri" },
                { href: "#iletisim", label: "İletişim" },
              ].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-background/70 hover:text-accent transition-colors text-sm">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="eyebrow text-accent">İletişim</span>
            <ul className="mt-5 space-y-3 text-sm">
              <li className="flex items-start gap-3 text-background/70">
                <MapPin size={16} className="mt-0.5 flex-shrink-0 text-accent" />
                Beylikdüzü, İstanbul
              </li>
              <li>
                <a href="tel:+902126951212" className="flex items-start gap-3 text-background/70 hover:text-accent transition-colors">
                  <Phone size={16} className="mt-0.5 flex-shrink-0 text-accent" />
                  (0212) 695 12 12
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 text-background/70 hover:text-accent transition-colors"
                >
                  <Instagram size={16} className="mt-0.5 flex-shrink-0 text-accent" />
                  @cotlacafegarden
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-background/50 text-xs">
            © {new Date().getFullYear()} Çotla Cafe Garden. Tüm hakları saklıdır.
          </p>
          <p className="text-background/50 text-xs italic font-display">
            Şehrin içinde saklı bir bahçe.
          </p>
        </div>
      </div>
    </footer>
  );
};
