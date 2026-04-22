import { Reveal } from "./Reveal";
import { Button } from "@/components/ui/button";
import { Cake, Briefcase, HeartHandshake, ArrowUpRight } from "lucide-react";
import gardenTable from "@/assets/garden-table.jpg";

const packages = [
  {
    icon: Cake,
    title: "Doğum Günü",
    desc: "Sürpriz pastalar, özel masa süslemesi ve bahçeye özel ışıklandırma ile unutulmaz bir kutlama.",
    points: ["Özel pasta seçenekleri", "Sürpriz organizasyonu", "Fotoğraf köşesi"],
  },
  {
    icon: Briefcase,
    title: "Kurumsal",
    desc: "Toplantı, lansman ve ekip etkinlikleri için tüm bahçeyi ya da özel bölümleri kiralayın.",
    points: ["Projeksiyon & ses sistemi", "Catering menüleri", "Özel hizmet ekibi"],
  },
  {
    icon: HeartHandshake,
    title: "Özel Davet",
    desc: "Nişan, sürpriz teklif ve aile buluşmaları için butik bir mekân, samimi bir hava.",
    points: ["Mum ışığı düzeni", "İmza menü tasarımı", "Müzik isteği"],
  },
];

export const Events = () => {
  return (
    <section className="relative py-16 md:py-36 bg-background overflow-hidden">
      <div className="container-elegant relative">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left visual */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-elegant">
                <img
                  src={gardenTable}
                  alt="Çotla özel etkinlik masası"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 md:bottom-6 md:left-6 md:right-6 text-background">
                  <span className="eyebrow text-accent">Özel Rezervasyon</span>
                  <p className="font-display italic text-xl sm:text-2xl md:text-3xl mt-2 leading-snug">
                    "Bahçenin bir köşesi, sadece sizin için."
                  </p>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 md:-top-5 md:-right-5">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border border-accent/40 flex items-center justify-center bg-background">
                  <span className="font-display italic text-accent text-xs md:text-sm text-center leading-tight">
                    Özel<br />Etkinlik
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right content */}
          <div className="lg:col-span-7">
            <Reveal>
              <span className="eyebrow">Etkinlikler</span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.1] mt-4 mb-5 md:mb-6">
                Anlamlı anlar için
                <br />
                <span className="italic">özel davetler.</span>
              </h2>
              <p className="text-foreground/70 leading-relaxed mb-8 md:mb-12 max-w-lg text-sm sm:text-base">
                Doğum günleri, kurumsal toplantılar ve özel kutlamalar için
                Çotla'nın bahçesini sizin için hazırlıyoruz. Detaylı bilgi ve
                rezervasyon için bize ulaşın.
              </p>
            </Reveal>

            <div className="space-y-4">
              {packages.map((p, i) => (
                <Reveal key={p.title} delay={150 + i * 120}>
                  <div className="group relative p-5 sm:p-7 md:p-8 border border-border/70 rounded-sm hover:border-accent/60 hover:bg-secondary/20 transition-all duration-500">
                    <div className="flex items-start gap-4 sm:gap-5">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0 rounded-full bg-primary/5 group-hover:bg-accent group-hover:text-accent-foreground flex items-center justify-center transition-all duration-500">
                        <p.icon size={18} strokeWidth={1.6} className="text-primary group-hover:text-accent-foreground transition-colors" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline justify-between gap-3 sm:gap-4 mb-2">
                          <h3 className="font-display text-xl sm:text-2xl text-primary group-hover:text-accent transition-colors">
                            {p.title}
                          </h3>
                          <span className="font-display italic text-accent/40 text-sm">
                            0{i + 1}
                          </span>
                        </div>
                        <p className="text-foreground/70 text-sm leading-relaxed mb-4">
                          {p.desc}
                        </p>
                        <ul className="flex flex-wrap gap-x-4 sm:gap-x-5 gap-y-2">
                          {p.points.map((pt) => (
                            <li key={pt} className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-foreground/60 flex items-center gap-2">
                              <span className="w-1 h-1 rounded-full bg-accent" />
                              {pt}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={500} className="mt-8 md:mt-10">
              <Button asChild variant="leaf" size="xl" className="w-full sm:w-auto">
                <a href="tel:+902126951212">
                  Etkinlik İçin Görüşelim
                  <ArrowUpRight size={16} />
                </a>
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
