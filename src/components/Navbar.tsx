import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const links = [
  { href: "#anasayfa", label: "Anasayfa" },
  { href: "#hakkimizda", label: "Hakkımızda" },
  { href: "#menu", label: "Menü" },
  { href: "#galeri", label: "Galeri" },
  { href: "#iletisim", label: "İletişim" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/85 backdrop-blur-xl shadow-soft py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container-elegant flex items-center justify-between">
        <a href="#anasayfa" className="flex items-center gap-3 group">
          <img
            src={logo}
            alt="Çotla Cafe Garden"
            className={`h-10 md:h-12 w-auto transition-all duration-500 ${
              scrolled ? "" : "brightness-0 invert"
            }`}
          />
          <div className="hidden sm:flex flex-col leading-none">
            <span className={`font-display text-base md:text-lg font-semibold tracking-tight transition-colors ${
              scrolled ? "text-primary" : "text-background"
            }`}>
              Çotla
            </span>
            <span className="font-display italic text-[10px] text-accent tracking-[0.2em] uppercase mt-1">
              Cafe Garden
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-10">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm uppercase tracking-[0.2em] font-medium relative transition-colors duration-300
                after:content-[''] after:absolute after:left-0 after:-bottom-1.5 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-500 hover:after:w-full
                ${scrolled ? "text-foreground hover:text-accent" : "text-background hover:text-accent"}`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button asChild variant={scrolled ? "leaf" : "hero"} size="default">
            <a href="tel:+902126951212">Rezervasyon</a>
          </Button>
        </div>

        <button
          className={`lg:hidden p-2 -mr-2 transition-colors ${scrolled ? "text-foreground" : "text-background"}`}
          onClick={() => setOpen(!open)}
          aria-label="Menü"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${
          open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="container-elegant py-6 bg-background/95 backdrop-blur-xl mt-3 rounded-lg shadow-elegant flex flex-col gap-5">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-foreground uppercase tracking-[0.2em] text-sm font-medium hover:text-accent transition-colors"
            >
              {l.label}
            </a>
          ))}
          <Button asChild variant="leaf" className="mt-2">
            <a href="tel:+902126951212">Rezervasyon</a>
          </Button>
        </div>
      </div>
    </header>
  );
};
