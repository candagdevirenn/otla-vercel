import { Reveal } from "./Reveal";
import { Award, Star, Coffee, Leaf, Sparkles } from "lucide-react";

const awards = [
  { icon: Star, label: "Google", value: "4.7", note: "Misafir puanı" },
  { icon: Award, label: "Time Out", note: "Beylikdüzü'nün en iyi bahçeli kafeleri 2024" },
  { icon: Coffee, label: "Specialty Coffee", note: "Seçili çekirdek partneri" },
  { icon: Leaf, label: "Green Spot", note: "Şehir içi yeşil mekânlar 2024" },
  { icon: Sparkles, label: "Foursquare", note: "En çok beğenilen kafeler listesi" },
  { icon: Award, label: "İBB Tavsiye", note: "Geç saatlere kadar açık kafeler" },
];

export const Awards = () => {
  return (
    <section className="relative py-16 md:py-20 bg-background border-y border-border/60 overflow-hidden">
      <div className="container-elegant">
        <Reveal className="text-center mb-10">
          <span className="eyebrow">Tanınma</span>
          <p className="font-display italic text-primary text-base md:text-lg mt-3">
            Misafirlerimizin ve sektörün takdir ettiği bir bahçe.
          </p>
        </Reveal>

        <Reveal delay={150}>
          <div
            className="relative overflow-hidden"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
            }}
          >
            <div className="flex gap-12 md:gap-20 animate-marquee-left hover:[animation-play-state:paused] py-2">
              {[...awards, ...awards, ...awards].map((a, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 flex-shrink-0 group"
                >
                  <div className="w-11 h-11 rounded-full border border-accent/30 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-500">
                    <a.icon size={18} strokeWidth={1.5} />
                  </div>
                  <div className="leading-tight">
                    <div className="font-display text-lg md:text-xl text-primary flex items-baseline gap-2">
                      {a.value && <span className="text-accent">{a.value}</span>}
                      {a.label}
                    </div>
                    <div className="text-[10px] uppercase tracking-[0.25em] text-foreground/50 mt-0.5">
                      {a.note}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
