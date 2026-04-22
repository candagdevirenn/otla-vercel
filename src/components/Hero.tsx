import { Star, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-garden.jpg";

export const Hero = () => {
  return (
    <section id="anasayfa" className="relative min-h-screen w-full overflow-hidden">
      {/* Background image with slow zoom */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={heroImg}
          alt="Çotla Cafe Garden — şehrin içinde saklı bir bahçe"
          width={1920}
          height={1080}
          className="h-full w-full object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>

      {/* Content */}
      <div className="relative container-elegant flex min-h-screen flex-col justify-center pt-28 pb-16 md:pt-32 md:pb-20">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-6 md:mb-8 animate-fade-in opacity-0" style={{ animationDelay: "0.2s" }}>
            <div className="h-px w-8 md:w-12 bg-accent" />
            <span className="eyebrow text-accent">Beylikdüzü, İstanbul</span>
          </div>

          <h1
            className="font-display text-background text-[2.5rem] leading-[1.05] sm:text-5xl md:text-7xl lg:text-8xl font-medium mb-6 md:mb-8 animate-fade-in-up opacity-0"
            style={{ animationDelay: "0.4s" }}
          >
            Şehrin İçinde
            <br />
            <span className="italic font-normal text-gradient-gold">Saklı Bir Bahçe</span>
          </h1>

          <p
            className="text-background/85 text-base sm:text-lg md:text-xl max-w-xl leading-relaxed mb-8 md:mb-10 animate-fade-in opacity-0"
            style={{ animationDelay: "0.7s" }}
          >
            Yemyeşil bir bahçede, premium kahveler, enfes tatlılar ve şıklığın
            buluştuğu butik kafe deneyimi. Her gün gece 02:00'a kadar sizinleyiz.
          </p>

          <div
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-10 md:mb-12 animate-fade-in opacity-0"
            style={{ animationDelay: "0.9s" }}
          >
            <Button asChild variant="hero" size="xl" className="w-full sm:w-auto">
              <a href="#menu">Menüyü İncele</a>
            </Button>
            <Button asChild variant="heroOutline" size="xl" className="w-full sm:w-auto">
              <a href="#iletisim">
                <MapPin className="mr-1" />
                Yol Tarifi Al
              </a>
            </Button>
          </div>

          <div
            className="flex flex-wrap items-center gap-x-3 gap-y-2 animate-fade-in opacity-0"
            style={{ animationDelay: "1.1s" }}
          >
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4].map((i) => (
                <Star key={i} size={16} className="fill-accent text-accent" />
              ))}
              <Star size={16} className="fill-accent text-accent" style={{ clipPath: "inset(0 30% 0 0)" }} />
            </div>
            <span className="text-background font-medium">4.7</span>
            <span className="text-background/60 text-xs sm:text-sm">Google'da yüzlerce mutlu misafir</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 animate-float">
        <span className="text-background/60 text-[10px] uppercase tracking-[0.3em]">Keşfet</span>
        <div className="w-px h-12 bg-background/40" />
      </div>
    </section>
  );
};
