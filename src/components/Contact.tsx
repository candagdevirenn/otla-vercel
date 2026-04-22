import { Reveal } from "./Reveal";
import { Phone, MapPin, Clock, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Contact = () => {
  const mapsUrl = "https://www.google.com/maps/dir/?api=1&destination=Çotla+Cafe+Garden+Beylikdüzü+İstanbul";

  return (
    <section id="iletisim" className="relative py-16 md:py-36 bg-primary text-primary-foreground overflow-hidden">
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div className="absolute inset-0" style={{
          backgroundImage: "radial-gradient(circle at 25% 25%, hsl(var(--accent)) 1px, transparent 1px)",
          backgroundSize: "32px 32px"
        }} />
      </div>

      <div className="container-elegant relative">
        <Reveal className="text-center mb-10 md:mb-16 max-w-2xl mx-auto">
          <span className="eyebrow text-accent">İletişim</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.1] mt-4 mb-5 md:mb-6">
            Sizi bahçemizde
            <br />
            <span className="italic text-gradient-gold">ağırlamak isteriz.</span>
          </h2>
          <p className="text-primary-foreground/70 leading-relaxed text-sm sm:text-base">
            Rezervasyon, kutlama planları veya sadece bir merhaba için bize ulaşın.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-5 gap-6 md:gap-8 lg:gap-12">
          {/* Info cards */}
          <div className="lg:col-span-2 space-y-3 md:space-y-4">
            <Reveal delay={100}>
              <a
                href="tel:+902126951212"
                className="group flex items-start gap-4 sm:gap-5 p-5 sm:p-7 bg-background/5 backdrop-blur-sm border border-background/10 hover:border-accent transition-all duration-500 rounded-sm"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 flex-shrink-0 rounded-full bg-accent text-accent-foreground flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <Phone size={16} />
                </div>
                <div className="min-w-0">
                  <span className="eyebrow text-accent">Telefon</span>
                  <p className="font-display text-xl sm:text-2xl mt-1 sm:mt-2 group-hover:text-accent transition-colors break-all">
                    (0212) 695 12 12
                  </p>
                  <p className="text-xs sm:text-sm text-primary-foreground/60 mt-1">Aramak için tıklayın</p>
                </div>
              </a>
            </Reveal>

            <Reveal delay={200}>
              <div className="flex items-start gap-4 sm:gap-5 p-5 sm:p-7 bg-background/5 backdrop-blur-sm border border-background/10 rounded-sm">
                <div className="w-11 h-11 sm:w-12 sm:h-12 flex-shrink-0 rounded-full bg-accent text-accent-foreground flex items-center justify-center">
                  <MapPin size={16} />
                </div>
                <div>
                  <span className="eyebrow text-accent">Adres</span>
                  <p className="font-display text-lg sm:text-xl mt-1 sm:mt-2 leading-snug">
                    Beylikdüzü, İstanbul
                  </p>
                  <p className="text-xs sm:text-sm text-primary-foreground/60 mt-1">Türkiye</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <div className="flex items-start gap-4 sm:gap-5 p-5 sm:p-7 bg-background/5 backdrop-blur-sm border border-background/10 rounded-sm">
                <div className="w-11 h-11 sm:w-12 sm:h-12 flex-shrink-0 rounded-full bg-accent text-accent-foreground flex items-center justify-center">
                  <Clock size={16} />
                </div>
                <div>
                  <span className="eyebrow text-accent">Çalışma Saatleri</span>
                  <p className="font-display text-lg sm:text-xl mt-1 sm:mt-2 leading-snug">Her gün</p>
                  <p className="text-xs sm:text-sm text-primary-foreground/60 mt-1">09:00 — 02:00</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={400}>
              <Button asChild variant="gold" size="xl" className="w-full mt-2">
                <a href={mapsUrl} target="_blank" rel="noreferrer">
                  <Navigation size={16} />
                  Yol Tarifi Al
                </a>
              </Button>
            </Reveal>
          </div>

          {/* Map */}
          <Reveal delay={200} className="lg:col-span-3">
            <div className="relative h-[320px] sm:h-[400px] lg:h-full lg:min-h-[480px] rounded-sm overflow-hidden shadow-elegant border border-background/10">
              <iframe
                title="Çotla Cafe Garden konum"
                src="https://www.google.com/maps?q=Beylikd%C3%BCz%C3%BC%2C+%C4%B0stanbul&output=embed"
                className="absolute inset-0 w-full h-full"
                style={{ filter: "grayscale(0.4) contrast(1.05)" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
