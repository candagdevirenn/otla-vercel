import { Reveal } from "./Reveal";
import interiorImg from "@/assets/interior.jpg";
import { Leaf, Coffee, Heart } from "lucide-react";

const values = [
  { icon: Leaf, title: "Doğal Atmosfer", desc: "Yemyeşil bitkiler ve doğal ışıkla iç içe huzurlu bir bahçe." },
  { icon: Coffee, title: "Premium Lezzet", desc: "Özenle seçilmiş kahve çekirdekleri ve butik tatlılar." },
  { icon: Heart, title: "Sıcak Misafirperverlik", desc: "Kendinizi evinizde hissedeceğiniz samimi bir deneyim." },
];

export const About = () => {
  return (
    <section id="hakkimizda" className="relative py-16 md:py-36 bg-gradient-cream overflow-hidden">
      <div className="container-elegant grid lg:grid-cols-2 gap-12 md:gap-16 lg:gap-24 items-center">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] w-full max-w-sm sm:max-w-md lg:max-w-lg mx-auto">
            <img
              src={interiorImg}
              alt="Çotla Cafe Garden iç mekan"
              loading="lazy"
              width={1024}
              height={1280}
              className="absolute inset-0 h-full w-full object-cover rounded-sm shadow-elegant"
            />
            <div className="absolute -bottom-4 -right-4 md:-bottom-10 md:-right-10 w-24 sm:w-32 md:w-48 aspect-square bg-accent/90 rounded-sm flex flex-col items-center justify-center text-center p-3 sm:p-4 shadow-gold">
              <span className="font-display text-2xl sm:text-3xl md:text-5xl text-foreground">2018</span>
              <span className="eyebrow text-foreground/70 mt-1">Kuruluş</span>
            </div>
            <div className="absolute -top-6 -left-6 md:-top-10 md:-left-10 hidden md:block">
              <div className="w-24 h-24 border border-accent/40 rounded-full" />
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="eyebrow">Hakkımızda</span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.1] mt-4 mb-6 md:mb-8">
              Bir fincan kahve,
              <br />
              <span className="italic">bir bahçe huzuru.</span>
            </h2>
          </Reveal>

          <Reveal delay={150}>
            <p className="text-foreground/80 text-sm sm:text-base md:text-lg leading-relaxed mb-5 md:mb-6">
              <strong className="text-primary font-medium">Çotla Cafe Garden</strong>, Beylikdüzü'nün
              kalbinde; şehrin yorgunluğundan uzaklaşmak isteyenlere özel olarak
              tasarlanmış yeşil bir kaçış noktası. Yemyeşil bahçemiz, butik
              dokunuşlarımız ve özenle hazırlanan menümüzle sıradan bir kafe
              deneyiminin çok ötesine geçiyoruz.
            </p>
            <p className="text-foreground/70 text-sm sm:text-base leading-relaxed mb-8 md:mb-10">
              Sabah kahvenizden gece sohbetlerinize kadar, her anınızda yanınızdayız.
              Her gün <span className="text-accent font-medium">gece 02:00'a kadar</span> açığız.
            </p>
          </Reveal>

          <div className="grid sm:grid-cols-3 gap-6 md:gap-6 mt-8 md:mt-10">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={200 + i * 100}>
                <div className="group">
                  <div className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3 md:mb-4 group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-500">
                    <v.icon size={18} className="text-primary group-hover:text-accent-foreground transition-colors" />
                  </div>
                  <h3 className="font-display text-base md:text-lg text-primary mb-1.5 md:mb-2">{v.title}</h3>
                  <p className="text-xs sm:text-sm text-foreground/70 leading-relaxed">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
