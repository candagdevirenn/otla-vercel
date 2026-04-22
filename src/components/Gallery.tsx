import { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";
import { ChevronLeft, ChevronRight, Instagram, Expand, X } from "lucide-react";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";
import hero from "@/assets/hero-garden.jpg";
import interior from "@/assets/interior.jpg";

const slides = [
  { src: gallery1, title: "Bahçe Terası", caption: "Güllerin gölgesinde sabah kahvesi" },
  { src: gallery4, title: "Akşam Atmosferi", caption: "Mum ışığında zarif anlar" },
  { src: gallery2, title: "Şefin Tatlıları", caption: "Her biri minik bir başyapıt" },
  { src: hero, title: "İmza Mekan", caption: "Yemyeşil bir kaçış noktası" },
  { src: gallery3, title: "Barista Sanatı", caption: "Her fincanda usta dokunuş" },
  { src: gallery6, title: "Sessiz Köşe", caption: "Bir kitap, bir kahve, sonsuz huzur" },
  { src: interior, title: "Kadife Salon", caption: "Şehrin saklı oturma odası" },
  { src: gallery5, title: "Brunch Saatleri", caption: "Hafta sonunun en lezzetli hâli" },
];

export const Gallery = () => {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const total = slides.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const autoplayRef = useRef<number | null>(null);

  const goTo = (i: number) => setActive((i + total) % total);
  const next = () => goTo(active + 1);
  const prev = () => goTo(active - 1);

  // Autoplay
  useEffect(() => {
    if (lightbox !== null) return;
    autoplayRef.current = window.setInterval(() => {
      setActive((a) => (a + 1) % total);
    }, 5000);
    return () => {
      if (autoplayRef.current) window.clearInterval(autoplayRef.current);
    };
  }, [total, lightbox]);

  // Lightbox keyboard
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((l) => (l !== null ? (l + 1) % total : null));
      if (e.key === "ArrowLeft") setLightbox((l) => (l !== null ? (l - 1 + total) % total : null));
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, total]);

  return (
    <section id="galeri" className="relative py-16 md:py-36 bg-gradient-cream overflow-hidden">
      {/* Decorative type */}
      <div className="absolute -bottom-12 -left-10 select-none pointer-events-none hidden lg:block">
        <span className="font-display italic text-[200px] leading-none text-primary/[0.04] whitespace-nowrap">
          Galeri
        </span>
      </div>

      <div className="container-elegant relative">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8 mb-10 md:mb-16">
          <div className="max-w-xl">
            <span className="eyebrow">Görsel Yolculuk</span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.1] mt-4">
              Bir bakışta <span className="italic">Çotla.</span>
            </h2>
            <p className="text-foreground/70 mt-4 leading-relaxed text-sm sm:text-base">
              Bahçemizden, fincanımızdan, masamızdan kareler.
            </p>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-3 text-primary hover:text-accent transition-colors self-start md:self-end"
          >
            <Instagram size={18} />
            <span className="uppercase tracking-[0.25em] text-[10px] sm:text-xs font-medium">@cotlacafegarden</span>
            <span className="h-px w-8 bg-current transition-all duration-500 group-hover:w-12" />
          </a>
        </Reveal>

        {/* Slider */}
        <Reveal delay={150}>
          <div className="relative">
            <div className="relative h-[340px] sm:h-[440px] md:h-[640px] overflow-hidden rounded-sm shadow-elegant group">
              <div
                ref={trackRef}
                className="flex h-full transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: `translateX(-${active * 100}%)` }}
              >
                {slides.map((s, i) => (
                  <div key={i} className="relative h-full w-full flex-shrink-0">
                    <img
                      src={s.src}
                      alt={s.title}
                      loading={i === 0 ? "eager" : "lazy"}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8 md:p-14">
                      <div className="max-w-xl">
                        <span className="eyebrow text-accent">{`0${(i % 9) + 1} — Çotla`}</span>
                        <h3 className="font-display text-xl sm:text-3xl md:text-5xl text-background mt-2 sm:mt-3 mb-1 sm:mb-2 leading-tight">
                          {s.title}
                        </h3>
                        <p className="text-background/80 text-xs sm:text-sm md:text-base font-display italic">
                          {s.caption}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Expand button — visible on mobile too */}
              <button
                onClick={() => setLightbox(active)}
                aria-label="Tam ekran görüntüle"
                className="absolute top-4 right-4 md:top-6 md:right-6 w-10 h-10 md:w-12 md:h-12 rounded-full bg-background/15 backdrop-blur-md text-background border border-background/20 flex items-center justify-center hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-500 md:opacity-0 md:group-hover:opacity-100"
              >
                <Expand size={16} />
              </button>

              {/* Counter */}
              <div className="absolute top-4 left-4 md:top-6 md:left-6 px-3 py-1.5 md:px-4 md:py-2 bg-background/15 backdrop-blur-md text-background border border-background/20 rounded-sm text-[10px] md:text-xs uppercase tracking-[0.2em]">
                <span className="text-accent">{String(active + 1).padStart(2, "0")}</span>
                <span className="opacity-50 mx-1">/</span>
                <span>{String(total).padStart(2, "0")}</span>
              </div>

              {/* Arrows */}
              <button
                onClick={prev}
                aria-label="Önceki"
                className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-14 md:h-14 rounded-full bg-background/15 backdrop-blur-md text-background border border-background/20 flex items-center justify-center hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-500"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={next}
                aria-label="Sonraki"
                className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-14 md:h-14 rounded-full bg-background/15 backdrop-blur-md text-background border border-background/20 flex items-center justify-center hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-500"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Thumbnails */}
            <div className="mt-6 grid grid-cols-4 md:grid-cols-8 gap-2 md:gap-3">
              {slides.map((s, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Slide ${i + 1}`}
                  className={`relative aspect-[4/3] overflow-hidden rounded-sm transition-all duration-500
                    ${active === i ? "ring-2 ring-accent ring-offset-2 ring-offset-background opacity-100" : "opacity-50 hover:opacity-100"}`}
                >
                  <img src={s.src} alt={s.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 z-[80] bg-foreground/95 backdrop-blur-md flex items-center justify-center p-4 md:p-8 animate-fade-in">
          <button
            onClick={() => setLightbox(null)}
            aria-label="Kapat"
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-background/10 text-background border border-background/20 flex items-center justify-center hover:bg-background hover:text-foreground transition-all"
          >
            <X size={20} />
          </button>
          <button
            onClick={() => setLightbox((l) => (l !== null ? (l - 1 + total) % total : null))}
            aria-label="Önceki"
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/10 text-background border border-background/20 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            onClick={() => setLightbox((l) => (l !== null ? (l + 1) % total : null))}
            aria-label="Sonraki"
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/10 text-background border border-background/20 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all"
          >
            <ChevronRight size={22} />
          </button>
          <img
            src={slides[lightbox].src}
            alt={slides[lightbox].title}
            className="max-h-full max-w-full object-contain rounded-sm shadow-elegant"
          />
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-background">
            <p className="font-display italic text-xl">{slides[lightbox].title}</p>
          </div>
        </div>
      )}
    </section>
  );
};
