import { Reveal } from "./Reveal";
import coffeeImg from "@/assets/coffee.jpg";
import dessertImg from "@/assets/dessert.jpg";
import snackImg from "@/assets/snack.jpg";
import icedImg from "@/assets/iced-coffee.jpg";
import brunchImg from "@/assets/brunch.jpg";
import { useState } from "react";
import { Award, Leaf, Sparkles, Flame, Coffee, Cake, UtensilsCrossed, GlassWater } from "lucide-react";

type Category = "kahveler" | "tatlilar" | "atistirmaliklar" | "icecekler";
type TagType = "imza" | "yeni" | "sef" | "vegan" | "populer";

type Item = {
  name: string;
  desc: string;
  notes?: string;
  size?: string; // gramaj / hacim
  image?: string;
  hero?: boolean;
  tag?: TagType;
};

const tagMeta: Record<TagType, { label: string; icon: typeof Award }> = {
  imza: { label: "İmza", icon: Sparkles },
  yeni: { label: "Yeni", icon: Leaf },
  sef: { label: "Şefin Seçimi", icon: Award },
  vegan: { label: "Vegan", icon: Leaf },
  populer: { label: "Popüler", icon: Flame },
};

const menu: Record<Category, Item[]> = {
  kahveler: [
    { name: "Flat White", desc: "İpeksi süt köpüğü, çift shot espresso", notes: "Etiyopya · Çikolata · Karamel", size: "180 ml", image: coffeeImg, hero: true, tag: "imza" },
    { name: "Iced Caramel Latte", desc: "Karamel notalı buzlu özel karışım", notes: "Buzlu · Tatlı · Kremamsı", size: "330 ml", image: icedImg, hero: true, tag: "yeni" },
    { name: "Cappuccino", desc: "Klasik İtalyan tarifi, tarçın esintisi", notes: "Süt · Sıcak · Yumuşak", size: "200 ml" },
    { name: "Filtre Kahve", desc: "Etiyopya yöresel çekirdek seçkisi", notes: "Sade · Aromatic · Meyvemsi", size: "240 ml" },
    { name: "Türk Kahvesi", desc: "Lokum eşliğinde geleneksel sunum", notes: "Klasik · Yoğun", size: "70 ml" },
    { name: "Espresso Tonic", desc: "Tonik ve espresso buluşması", notes: "Ferahlatıcı · Buzlu", size: "250 ml" },
    { name: "Mocha", desc: "Bitter çikolata, espresso, buharlanmış süt", notes: "Çikolatalı · Tatlı", size: "240 ml" },
    { name: "Cortado", desc: "Eşit oranda espresso ve süt", notes: "Dengeli · Yumuşak", size: "120 ml" },
  ],
  tatlilar: [
    { name: "Berry Cheesecake", desc: "Frenk üzümü ve altın yaldız ile", notes: "Krem peynir · Meyveli · 24K", size: "140 g", image: dessertImg, hero: true, tag: "sef" },
    { name: "San Sebastian", desc: "Bask usulü bebek cheesecake", notes: "Yanmış · Karamelize", size: "130 g" },
    { name: "Tiramisu", desc: "Mascarpone & espresso, klasik İtalyan", notes: "Kahveli · Kremamsı", size: "150 g" },
    { name: "Çikolatalı Sufle", desc: "Akışkan çikolata kalp, vanilya dondurma", notes: "Sıcak · Akışkan", size: "120 g", tag: "populer" },
    { name: "Brownie à la Mode", desc: "Sıcak brownie, ev yapımı dondurma", notes: "Çikolatalı · Sıcak-Soğuk", size: "160 g" },
    { name: "Magnolia", desc: "Bisküvili özel tarif, mevsim meyveleri", notes: "Hafif · Meyveli", size: "180 g" },
    { name: "Pavlova", desc: "Çıtır beze, krem şanti ve taze meyveler", notes: "Hafif · Çıtır · Taze", size: "150 g" },
    { name: "Pistachio Crème", desc: "Antep fıstığı kreması, kavrulmuş notalar", notes: "Fıstıklı · Yoğun", size: "130 g", tag: "yeni" },
  ],
  atistirmaliklar: [
    { name: "Brunch Tabağı", desc: "Eggs benedict, avokado, taze meyveler", notes: "Yumurta · Avokado · Meyve", size: "2 kişilik", image: brunchImg, hero: true, tag: "sef" },
    { name: "Avokado Toast", desc: "Mikroyeşillikler ve kaçak yumurta", notes: "Sağlıklı · Doyurucu", size: "260 g", image: snackImg, hero: true, tag: "populer" },
    { name: "Smoked Salmon Bagel", desc: "Krem peynir, kapari, taze dereotu", notes: "Somon · Hafif", size: "240 g" },
    { name: "Caesar Salad", desc: "Izgara tavuk, parmesan, ev yapımı sos", notes: "Salata · Tavuk", size: "320 g" },
    { name: "Truffle Fries", desc: "Trüf yağı ve parmesan ile", notes: "Trüf · Sıcak", size: "200 g" },
    { name: "Mevsim Çorbası", desc: "Şefin günlük seçimi", notes: "Sıcak · Mevsimsel", size: "300 ml" },
    { name: "Burrata Salad", desc: "Taze burrata, cherry domates, fesleğen", notes: "İtalyan · Taze", size: "280 g", tag: "yeni" },
    { name: "Croque Madame", desc: "Fransız klasiği, bechamel ve yumurta", notes: "Sıcak · Doyurucu", size: "300 g" },
  ],
  icecekler: [
    { name: "Matcha Latte", desc: "Japon seramonik matcha, badem sütü", notes: "Bitkisel · Antioksidan", size: "300 ml", tag: "vegan" },
    { name: "Chai Latte", desc: "Baharatlı Hint çayı, buharlanmış süt", notes: "Baharatlı · Sıcak", size: "280 ml" },
    { name: "Lavanta Limonata", desc: "Ev yapımı lavanta şurubu, taze limon", notes: "Ferah · Aromatic", size: "400 ml", tag: "imza" },
    { name: "Frenk Üzümü Soda", desc: "Doğal meyve özleri, taze nane", notes: "Buzlu · Meyveli", size: "330 ml" },
    { name: "Cold Brew", desc: "12 saat demlenmiş yumuşak içim", notes: "Yumuşak · Buzlu", size: "300 ml" },
    { name: "Sıcak Çikolata", desc: "Belçika çikolatası, marshmallow", notes: "Sıcak · Tatlı", size: "240 ml" },
  ],
};

const tabs: {
  id: Category;
  label: string;
  sub: string;
  icon: typeof Coffee;
  tagline: string;
  origin: string;
}[] = [
  { id: "kahveler", label: "Kahveler", sub: "I", icon: Coffee, tagline: "Çekirdekten fincana özen", origin: "Etiyopya · Brezilya · Kolombiya" },
  { id: "tatlilar", label: "Tatlılar", sub: "II", icon: Cake, tagline: "Şefin elinden küçük başyapıtlar", origin: "Ev yapımı · Günlük taze" },
  { id: "atistirmaliklar", label: "Atıştırmalıklar", sub: "III", icon: UtensilsCrossed, tagline: "Hafif tabaklar, doyurucu lezzetler", origin: "Mevsim · Yerel üretici" },
  { id: "icecekler", label: "İçecekler", sub: "IV", icon: GlassWater, tagline: "Buzlu, ferah, bitkisel notalar", origin: "Botanik · Ev yapımı şurup" },
];

const TagBadge = ({ tag, dark = false }: { tag: TagType; dark?: boolean }) => {
  const meta = tagMeta[tag];
  const Icon = meta.icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] font-medium px-3 py-1.5 rounded-sm border backdrop-blur-md ${
        dark
          ? "bg-background/95 text-primary border-accent/30"
          : "bg-primary/[0.04] text-primary border-accent/30"
      }`}
    >
      <Icon size={11} className="text-accent" />
      {meta.label}
    </span>
  );
};

export const Menu = () => {
  const [active, setActive] = useState<Category>("kahveler");
  const items = menu[active];
  const heroItems = items.filter((i) => i.hero);
  const restItems = items.filter((i) => !i.hero);
  const activeTab = tabs.find((t) => t.id === active)!;
  const ActiveIcon = activeTab.icon;

  return (
    <section id="menu" className="relative py-16 md:py-36 bg-background overflow-hidden">
      {/* Decorative type */}
      <div className="absolute top-12 -right-10 select-none pointer-events-none hidden lg:block">
        <span className="font-display italic text-[180px] leading-none text-primary/[0.04] whitespace-nowrap">
          Menü
        </span>
      </div>

      {/* Decorative botanical */}
      <div className="absolute top-1/3 left-0 w-px h-40 bg-accent/20 hidden lg:block" />
      <div className="absolute bottom-1/4 right-0 w-px h-40 bg-accent/20 hidden lg:block" />

      <div className="container-elegant relative">
        {/* Header */}
        <Reveal className="text-center max-w-2xl mx-auto mb-10 md:mb-16">
          <span className="eyebrow">Lezzet Seçkisi</span>
          <div className="flex items-center justify-center gap-3 sm:gap-4 mt-4 mb-5 md:mb-6">
            <span className="h-px w-8 sm:w-10 bg-accent/40" />
            <span className="font-display italic text-accent text-sm">la carte</span>
            <span className="h-px w-8 sm:w-10 bg-accent/40" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.1] mb-5 md:mb-6">
            Damak için <span className="italic">küçük şiirler</span>
          </h2>
          <p className="text-foreground/70 leading-relaxed text-sm sm:text-base">
            Özenle seçilmiş çekirdeklerden butik tatlılarımıza kadar, her bir
            sunum bir hikâye anlatır. Detaylı menü için kafemize bekleriz.
          </p>
        </Reveal>

        {/* Tabs — horizontal scroll on mobile */}
        <Reveal className="mb-12 md:mb-20" delay={100}>
          <div className="flex md:flex-wrap md:justify-center gap-2 md:gap-3 overflow-x-auto -mx-5 px-5 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 pb-2 md:pb-0" style={{ scrollbarWidth: "none" }}>
            {tabs.map((t) => {
              const Icon = t.icon;
              const isActive = active === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setActive(t.id)}
                  className={`group relative inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-5 md:px-7 py-3 sm:py-3.5 text-[10px] md:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] font-medium transition-all duration-500 rounded-sm whitespace-nowrap flex-shrink-0
                    ${isActive
                      ? "text-primary-foreground bg-primary shadow-soft"
                      : "text-primary border border-primary/20 hover:border-accent hover:text-accent bg-transparent"
                    }`}
                >
                  <Icon size={13} strokeWidth={1.6} className={isActive ? "text-accent" : "text-accent/60"} />
                  <span className={`font-display italic text-sm sm:text-base normal-case tracking-normal ${isActive ? "text-accent" : "text-accent/60"}`}>
                    {t.sub}
                  </span>
                  {t.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Premium category header */}
        <Reveal delay={150} key={`head-${active}`}>
          <div className="relative mb-12 md:mb-20">
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
            <div className="relative bg-background mx-auto max-w-3xl px-4 sm:px-6 md:px-10 py-6 sm:py-8 md:py-10 text-center border-y border-accent/30">
              <div className="absolute top-0 left-0 w-3 h-3 border-l border-t border-accent" />
              <div className="absolute top-0 right-0 w-3 h-3 border-r border-t border-accent" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-l border-b border-accent" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-r border-b border-accent" />

              <div className="flex items-center justify-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                <span className="font-display italic text-accent text-lg sm:text-xl">{activeTab.sub}.</span>
                <ActiveIcon size={16} className="text-accent" strokeWidth={1.6} />
                <span className="eyebrow">Bölüm</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl md:text-5xl text-primary leading-tight mb-2 sm:mb-3">
                {activeTab.label}
              </h3>
              <p className="font-display italic text-foreground/65 text-sm sm:text-base md:text-lg mb-3 sm:mb-4">
                {activeTab.tagline}
              </p>
              <div className="flex items-center justify-center gap-2 sm:gap-3 text-[9px] sm:text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.3em] text-foreground/50 flex-wrap">
                <span className="h-px w-6 sm:w-8 bg-accent/40" />
                <span className="px-1">{activeTab.origin}</span>
                <span className="h-px w-6 sm:w-8 bg-accent/40" />
              </div>
            </div>
            <div className="text-center mt-4 sm:mt-6">
              <span className="text-[10px] uppercase tracking-[0.25em] sm:tracking-[0.3em] text-foreground/40">
                {String(items.length).padStart(2, "0")} Seçenek · Mevsime Özel
              </span>
            </div>
          </div>
        </Reveal>

        {/* Featured grid — premium hero cards */}
        {heroItems.length > 0 && (
          <div className="grid md:grid-cols-2 gap-8 md:gap-10 mb-20" key={`hero-${active}`}>
            {heroItems.map((item, i) => (
              <article
                key={item.name}
                className="group relative animate-fade-in-up opacity-0"
                style={{ animationDelay: `${i * 120}ms`, animationFillMode: "forwards" }}
              >
                {/* Image card */}
                <div className="relative overflow-hidden rounded-sm shadow-soft group-hover:shadow-elegant transition-all duration-700">
                  <div className="relative aspect-[5/4] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      width={1024}
                      height={820}
                      className="h-full w-full object-cover transition-transform duration-[1800ms] group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/30 to-transparent" />

                    {/* Tag */}
                    {item.tag && (
                      <div className="absolute top-5 left-5">
                        <TagBadge tag={item.tag} dark />
                      </div>
                    )}

                    {/* Size pill (top-right) */}
                    {item.size && (
                      <div className="absolute top-5 right-5">
                        <span className="inline-flex items-center bg-background/95 backdrop-blur-md text-primary text-[10px] uppercase tracking-[0.25em] font-medium px-3 py-1.5 rounded-sm border border-accent/30">
                          {item.size}
                        </span>
                      </div>
                    )}

                    {/* Number watermark */}
                    <div className="absolute bottom-5 right-6 font-display italic text-background/30 text-5xl leading-none">
                      0{i + 1}
                    </div>

                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-7 md:p-9 text-background">
                      <h4 className="font-display text-3xl md:text-4xl mb-3 leading-tight">
                        {item.name}
                      </h4>
                      <p className="text-background/85 text-sm md:text-base leading-relaxed mb-4 max-w-md">
                        {item.desc}
                      </p>
                      {item.notes && (
                        <div className="flex items-center gap-3">
                          <span className="h-px w-6 bg-accent" />
                          <p className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-accent font-medium">
                            {item.notes}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Sub-section divider */}
        {restItems.length > 0 && (
          <Reveal delay={100}>
            <div className="flex items-center gap-6 mb-12">
              <span className="eyebrow">Tüm Seçenekler</span>
              <div className="flex-1 h-px bg-border/70" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-foreground/40">
                À la carte
              </span>
            </div>
          </Reveal>
        )}

        {/* Premium list — refined cards */}
        <div className="grid md:grid-cols-2 gap-x-12 md:gap-x-20 gap-y-2" key={`list-${active}`}>
          {restItems.map((item, i) => (
            <div
              key={item.name}
              className="group relative flex items-start gap-6 py-7 border-b border-border/50 last:border-b-0 hover:border-accent/40 transition-colors duration-500 animate-fade-in opacity-0"
              style={{ animationDelay: `${i * 60 + 200}ms`, animationFillMode: "forwards" }}
            >
              {/* Number with circle on hover */}
              <div className="flex flex-col items-center pt-1 flex-shrink-0">
                <span className="font-display italic text-accent/50 group-hover:text-accent text-base transition-colors duration-500 w-8 text-center">
                  {String(i + heroItems.length + 1).padStart(2, "0")}
                </span>
                <span className="block w-px h-6 bg-accent/20 mt-2 group-hover:h-10 group-hover:bg-accent/50 transition-all duration-500" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-3 mb-2 flex-wrap">
                  <h4 className="font-display text-xl md:text-2xl text-primary group-hover:text-accent transition-colors duration-500">
                    {item.name}
                  </h4>
                  <span className="flex-1 border-b border-dotted border-border/80 mb-1 min-w-[20px]" />
                  {item.size && (
                    <span className="text-[10px] uppercase tracking-[0.25em] text-foreground/55 font-medium whitespace-nowrap font-body">
                      {item.size}
                    </span>
                  )}
                </div>

                <p className="text-sm text-foreground/70 leading-relaxed mb-3 max-w-md">
                  {item.desc}
                </p>

                <div className="flex items-center gap-3 flex-wrap">
                  {item.notes && (
                    <p className="text-[10px] uppercase tracking-[0.25em] text-foreground/45">
                      {item.notes}
                    </p>
                  )}
                  {item.tag && (
                    <>
                      {item.notes && <span className="text-accent/40">·</span>}
                      <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-accent font-medium">
                        <Sparkles size={10} />
                        {tagMeta[item.tag].label}
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer note — premium */}
        <Reveal className="mt-20" delay={200}>
          <div className="max-w-3xl mx-auto text-center border-t border-accent/20 pt-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-8 bg-accent/40" />
              <Leaf size={14} className="text-accent" strokeWidth={1.6} />
              <span className="h-px w-8 bg-accent/40" />
            </div>
            <p className="font-display italic text-primary/80 text-base md:text-lg leading-relaxed mb-3">
              Mevsime özel günlük menümüz, şefin esinlendiği lezzetlerle her gün
              yeniden yazılır.
            </p>
            <p className="text-[10px] uppercase tracking-[0.3em] text-foreground/45">
              Alerjen bilgisi için lütfen servis ekibimize danışınız
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
