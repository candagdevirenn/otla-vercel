import { Reveal } from "./Reveal";
import { Sunrise, Sun, Sunset, Moon } from "lucide-react";
import brunch from "@/assets/brunch.jpg";
import coffee from "@/assets/coffee.jpg";
import iced from "@/assets/iced-coffee.jpg";
import garden from "@/assets/garden-table.jpg";

const moments = [
  {
    icon: Sunrise,
    time: "08:00 — 11:00",
    title: "Sabah",
    sub: "Sakin başlangıç",
    desc: "Filtre kahve, taze sıkılmış portakal suyu ve mevsim brunch'ları ile güne yumuşak bir giriş.",
    image: brunch,
  },
  {
    icon: Sun,
    time: "11:00 — 17:00",
    title: "Öğle",
    sub: "Üretken anlar",
    desc: "Hafif öğle menüsü, imza salatalar ve uzun çalışma molaları için ideal bir atmosfer.",
    image: coffee,
  },
  {
    icon: Sunset,
    time: "17:00 — 22:00",
    title: "Akşam",
    sub: "Altın saat",
    desc: "Bahçenin ışıklarla buluştuğu, kalabalık dostluk masalarının ve uzun sohbetlerin saati.",
    image: iced,
  },
  {
    icon: Moon,
    time: "22:00 — 02:00",
    title: "Gece",
    sub: "Mum ışığında",
    desc: "Akustik müzik, bir kadeh şarap ve şehrin sessizliğinde derin sohbetler için son durak.",
    image: garden,
  },
];

export const Moments = () => {
  return (
    <section className="relative py-16 md:py-36 bg-gradient-cream overflow-hidden">
      <div className="absolute top-12 -right-10 select-none pointer-events-none hidden lg:block">
        <span className="font-display italic text-[200px] leading-none text-primary/[0.04] whitespace-nowrap">
          Anlar
        </span>
      </div>

      <div className="container-elegant relative">
        <Reveal className="text-center max-w-2xl mx-auto mb-10 md:mb-16">
          <span className="eyebrow">Günün Hikâyesi</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.1] mt-4 mb-5 md:mb-6">
            Her saat <span className="italic">başka bir Çotla.</span>
          </h2>
          <p className="text-foreground/70 leading-relaxed text-sm sm:text-base">
            Sabahın ilk ışığından gece yarısının sessizliğine — bir gün boyunca
            dört farklı atmosfer, tek bir bahçe.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
          {moments.map((m, i) => (
            <Reveal key={m.title} delay={i * 120}>
              <article className="group relative h-[380px] sm:h-[460px] md:h-[520px] overflow-hidden rounded-sm shadow-soft hover:shadow-elegant transition-all duration-700">
                <img
                  src={m.image}
                  alt={m.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1800ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-primary/10" />

                <div className="absolute top-5 left-5 md:top-6 md:left-6 flex items-center gap-3">
                  <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-background/15 backdrop-blur-md border border-background/25 flex items-center justify-center text-background">
                    <m.icon size={15} strokeWidth={1.6} />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.2em] md:tracking-[0.25em] text-background/80 font-medium">
                    {m.time}
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7 text-background">
                  <span className="font-display italic text-accent text-sm">{m.sub}</span>
                  <h3 className="font-display text-2xl sm:text-3xl md:text-4xl mt-1 mb-2 md:mb-3 leading-none">
                    {m.title}
                  </h3>
                  <p className="text-background/85 text-xs sm:text-sm leading-relaxed line-clamp-3">
                    {m.desc}
                  </p>
                  <div className="mt-4 md:mt-5 h-px w-12 bg-accent transition-all duration-500 group-hover:w-20" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
