import { Reveal } from "./Reveal";
import { Quote, Star } from "lucide-react";

const reviews = [
  {
    name: "Elif Yıldız",
    role: "Google",
    rating: 5,
    text: "Beylikdüzü'nde böyle bir mekan olduğuna inanamadım. Tam anlamıyla şehrin içinde saklı bir bahçe. Atmosfer mükemmel, akşam ışıklandırması ayrı bir hava katıyor.",
    initial: "EY",
  },
  {
    name: "Mehmet Arslan",
    role: "Instagram",
    rating: 5,
    text: "Berry cheesecake'i denemeden gelmeyin! Sunum, lezzet, servis... her detay düşünülmüş. Eşimle birlikte düzenli müşterisi olduk. Personel inanılmaz nazik.",
    initial: "MA",
  },
  {
    name: "Zeynep Demir",
    role: "Google",
    rating: 5,
    text: "Foto çekmek için harika, oturmak için daha da harika. Bahçeli bölüm gerçekten cennet köşesi. Filtre kahveleri özenle hazırlıyorlar, çekirdek seçimleri çok iyi.",
    initial: "ZD",
  },
  {
    name: "Burak Öztürk",
    role: "Tripadvisor",
    rating: 5,
    text: "Premium bir kafe deneyimi. Çalışmak için sessiz, sohbet için samimi, randevu için romantik. Gece 02:00'a kadar açık olması büyük avantaj.",
    initial: "BÖ",
  },
  {
    name: "Selin Kaya",
    role: "Instagram",
    rating: 5,
    text: "Brunch tabağı ve cappuccino kombinasyonu efsane. Hizmet kalitesi gerçekten çok yüksek. Mekanın dekorasyonu, özellikle yeşillikler ve kadife oturma alanları çok şık.",
    initial: "SK",
  },
  {
    name: "Ahmet Çelik",
    role: "Google",
    rating: 5,
    text: "İstanbul'da denediğim en iyi flat white. Çekirdek kalitesi belli oluyor. Bahçe konsepti İstanbul ortalamasının çok üstünde, sanki yurt dışındasınız.",
    initial: "AÇ",
  },
  {
    name: "Deniz Aksoy",
    role: "Instagram",
    rating: 4,
    text: "Hafta sonları biraz kalabalık olabiliyor ama beklemeye değiyor. Tatlı seçeneği çok geniş, San Sebastian özellikle harikaydı. Servis nazik ve hızlı.",
    initial: "DA",
  },
  {
    name: "Cansu Yılmaz",
    role: "Google",
    rating: 5,
    text: "Doğum günü kutlamamı burada yaptım, mükemmel bir gece geçirdik. Müzik seçimi, ambians, ikram her şey kusursuzdu. Teşekkürler Çotla ekibi!",
    initial: "CY",
  },
];

// Duplicate the array so the marquee loop appears seamless
const looped = [...reviews, ...reviews];

const ReviewCard = ({ r }: { r: (typeof reviews)[number] }) => (
  <div className="relative w-[280px] sm:w-[360px] md:w-[420px] flex-shrink-0 bg-background/[0.04] backdrop-blur-sm border border-background/10 rounded-sm p-5 sm:p-7 md:p-8 hover:border-accent/40 transition-all duration-700 group">
    <Quote
      className="absolute top-4 right-5 text-accent/30 group-hover:text-accent/60 transition-colors duration-700"
      size={28}
      strokeWidth={1.2}
    />

    <div className="flex items-center gap-1 mb-4 sm:mb-5">
      {Array.from({ length: 5 }).map((_, idx) => (
        <Star
          key={idx}
          size={13}
          className={idx < r.rating ? "fill-accent text-accent" : "text-accent/20"}
        />
      ))}
    </div>

    <p className="font-display italic text-sm sm:text-base md:text-lg leading-relaxed text-primary-foreground/95 mb-5 sm:mb-7 line-clamp-5">
      "{r.text}"
    </p>

    <div className="flex items-center gap-3 pt-5 border-t border-background/10">
      <div className="w-10 h-10 rounded-full bg-gradient-gold text-foreground flex items-center justify-center font-display text-xs font-medium">
        {r.initial}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-display text-base truncate">{r.name}</p>
        <p className="text-[10px] uppercase tracking-[0.25em] text-accent">{r.role}</p>
      </div>
    </div>
  </div>
);

export const Reviews = () => {
  return (
    <section className="relative py-16 md:py-36 bg-primary text-primary-foreground overflow-hidden">
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle at 25% 25%, hsl(var(--accent)) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      {/* Decorative type */}
      <div className="absolute top-12 -left-10 select-none pointer-events-none hidden lg:block">
        <span className="font-display italic text-[200px] leading-none text-background/[0.04] whitespace-nowrap">
          Yorumlar
        </span>
      </div>

      <div className="relative">
        <Reveal className="container-elegant text-center max-w-2xl mx-auto mb-10 md:mb-16">
          <span className="eyebrow text-accent">Misafirlerimiz</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.1] mt-4 mb-6">
            Onların <span className="italic text-gradient-gold">sözleri.</span>
          </h2>
          <div className="flex items-center justify-center gap-3 mt-6 flex-wrap">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4].map((i) => (
                <Star key={i} size={16} className="fill-accent text-accent" />
              ))}
              <Star size={16} className="fill-accent text-accent" style={{ clipPath: "inset(0 30% 0 0)" }} />
            </div>
            <span className="font-display text-xl sm:text-2xl">4.7</span>
            <span className="text-primary-foreground/60 text-xs sm:text-sm">/ 5 — 350+ yorum</span>
          </div>
        </Reveal>

        {/* Marquee — top row */}
        <Reveal delay={150}>
          <div
            className="relative overflow-hidden mb-6"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
            }}
          >
            <div className="flex gap-6 animate-marquee-left hover:[animation-play-state:paused]">
              {looped.map((r, i) => (
                <ReviewCard key={`top-${i}`} r={r} />
              ))}
            </div>
          </div>
        </Reveal>

        {/* Marquee — bottom row, reverse direction */}
        <Reveal delay={300}>
          <div
            className="relative overflow-hidden"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
            }}
          >
            <div className="flex gap-6 animate-marquee-right hover:[animation-play-state:paused]">
              {[...looped].reverse().map((r, i) => (
                <ReviewCard key={`bot-${i}`} r={r} />
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal className="container-elegant text-center mt-14" delay={400}>
          <p className="text-sm text-primary-foreground/60 italic font-display">
            — Daha fazla yorum için Google ve Instagram'da bizi takip edin —
          </p>
        </Reveal>
      </div>
    </section>
  );
};
