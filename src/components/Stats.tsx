import { Reveal } from "./Reveal";

const stats = [
  { value: "4.7", label: "Google Puanı", suffix: "/5" },
  { value: "350+", label: "Mutlu Yorum" },
  { value: "02:00", label: "Geç Açık" },
  { value: "2018", label: "Sizinleyiz" },
];

export const Stats = () => {
  return (
    <section className="relative py-12 md:py-20 bg-secondary border-y border-accent/20">
      <div className="container-elegant">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 100}
              className="text-center group"
            >
              <div className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-primary mb-2 transition-colors group-hover:text-accent">
                {s.value}
                {s.suffix && <span className="text-accent text-lg sm:text-2xl md:text-3xl align-top ml-1">{s.suffix}</span>}
              </div>
              <div className="eyebrow text-foreground/60 text-[9px] sm:text-xs">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
