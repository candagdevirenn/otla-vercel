import { Reveal } from "./Reveal";
import { Wifi, Trees, Music2, Car, Dog, Cake, Sun, Wine } from "lucide-react";

const features = [
  { icon: Trees, title: "Yeşil Bahçe", desc: "Yemyeşil bitkiler ve doğal gölgeliklerle çevrili açık alan." },
  { icon: Wifi, title: "Hızlı Wi-Fi", desc: "Çalışmak ya da uzun sohbetler için kesintisiz bağlantı." },
  { icon: Music2, title: "Akustik Müzik", desc: "Hafta sonları canlı performanslar ve özenle seçilmiş listeler." },
  { icon: Car, title: "Vale Hizmeti", desc: "Akşam saatlerinde misafirlerimize özel vale konforu." },
  { icon: Dog, title: "Pet-Friendly", desc: "Sevimli dostlarınızla birlikte gelmekten çekinmeyin." },
  { icon: Cake, title: "Özel Kutlamalar", desc: "Doğum günleri ve sürprizler için özel düzenlemeler." },
  { icon: Sun, title: "Açık Teras", desc: "Güneş ışığı veya yıldızların altında zarif bir köşe." },
  { icon: Wine, title: "Şarap Eşliği", desc: "Akşamları seçili şaraplar ve atıştırmalıklar." },
];

export const Experience = () => {
  return (
    <section className="relative py-16 md:py-36 bg-background overflow-hidden">
      <div className="absolute -top-12 -left-10 select-none pointer-events-none hidden lg:block">
        <span className="font-display italic text-[200px] leading-none text-primary/[0.04] whitespace-nowrap">
          Deneyim
        </span>
      </div>

      <div className="container-elegant relative">
        <Reveal className="text-center max-w-2xl mx-auto mb-10 md:mb-16">
          <span className="eyebrow">Atmosfer</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.1] mt-4 mb-5 md:mb-6">
            Her detay, <span className="italic">sizin için.</span>
          </h2>
          <p className="text-foreground/70 leading-relaxed text-sm sm:text-base">
            Çotla'da yalnızca bir kahve içmiyor, özenle düşünülmüş bir deneyimin
            içine giriyorsunuz. Sabah ışığından gece sohbetine kadar her an için
            küçük dokunuşlar.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border/60 border border-border/60 rounded-sm overflow-hidden">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 60}>
              <div className="group relative h-full bg-background hover:bg-secondary/30 transition-colors duration-700 p-5 sm:p-7 md:p-9 flex flex-col items-start min-h-[180px] sm:min-h-[200px] md:min-h-[220px]">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/5 flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-500">
                  <f.icon size={18} className="text-primary group-hover:text-accent-foreground transition-colors" strokeWidth={1.6} />
                </div>
                <h3 className="font-display text-base sm:text-lg md:text-xl text-primary mb-1.5 sm:mb-2 leading-tight">{f.title}</h3>
                <p className="text-xs sm:text-sm text-foreground/65 leading-relaxed">{f.desc}</p>
                <span className="absolute top-3 right-3 sm:top-5 sm:right-5 font-display italic text-accent/30 text-xs sm:text-sm">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
