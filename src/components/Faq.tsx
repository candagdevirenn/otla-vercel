import { Reveal } from "./Reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

const faqs = [
  {
    q: "Rezervasyon yapmam gerekiyor mu?",
    a: "Hafta içi genellikle masa bulabilirsiniz. Ancak hafta sonu, akşam saatleri ve özel günlerde bahçenin dolması ihtimaline karşı (0212) 695 12 12 numarasından önceden rezervasyon yapmanızı öneririz.",
  },
  {
    q: "Kaçta açıp kaçta kapanıyorsunuz?",
    a: "Çotla Cafe Garden her gün sabah 09:00'dan gece 02:00'a kadar açıktır. Sabah brunch'tan gece sohbetine her saat sizinleyiz.",
  },
  {
    q: "Evcil hayvanımı getirebilir miyim?",
    a: "Tabii ki! Bahçe alanımız tamamen pet-friendly'dir. Sevimli dostlarınız için su kabı ve özel bir köşe her zaman hazır.",
  },
  {
    q: "Doğum günü veya özel kutlama organize ediyor musunuz?",
    a: "Evet, doğum günleri, sürpriz teklifler, kurumsal etkinlikler ve özel davetler için bahçenin bir bölümünü ya da tamamını kiralayabilirsiniz. Detaylar için lütfen bizimle iletişime geçin.",
  },
  {
    q: "Paket servis ya da kuryeyle teslim seçeneğiniz var mı?",
    a: "Evet, temassız teslimat hizmetimiz mevcuttur. Sipariş için bizi arayabilir veya popüler yemek platformlarımız üzerinden ulaşabilirsiniz.",
  },
  {
    q: "Wi-Fi ve uzun süreli çalışma için uygun mu?",
    a: "Yüksek hızlı Wi-Fi'mız tüm misafirlerimize açıktır. Sessiz iç salon bölümümüz, gün içi çalışmak veya küçük toplantılar için ideal bir ortam sunar.",
  },
  {
    q: "Vegan ve glutensiz seçenekleriniz var mı?",
    a: "Menümüzde özenle hazırlanmış vegan ve glutensiz alternatifler bulunmaktadır. Şefimiz, alerjen tercihlerinize göre özel öneriler sunmaktan mutluluk duyar.",
  },
  {
    q: "Otopark var mı?",
    a: "Akşam saatlerinde vale hizmetimiz mevcuttur. Gündüz misafirlerimiz için yakın çevrede ücretsiz park alanları kullanılabilir.",
  },
];

export const Faq = () => {
  return (
    <section className="relative py-16 md:py-36 bg-gradient-cream overflow-hidden">
      <div className="absolute -bottom-12 -right-10 select-none pointer-events-none hidden lg:block">
        <span className="font-display italic text-[200px] leading-none text-primary/[0.04] whitespace-nowrap">
          Sorular
        </span>
      </div>

      <div className="container-elegant relative">
        <div className="grid lg:grid-cols-12 gap-8 md:gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <span className="eyebrow">SSS</span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.1] mt-4 mb-5 md:mb-6">
                Aklınızdaki
                <br />
                <span className="italic">her soru.</span>
              </h2>
              <p className="text-foreground/70 leading-relaxed mb-8 md:mb-10 max-w-sm text-sm sm:text-base">
                Misafirlerimizden gelen en sık soruları sizin için derledik.
                Daha fazlası için her zaman bir telefon kadar yakınız.
              </p>
            </Reveal>

            <Reveal delay={200}>
              <div className="hidden lg:block p-7 border border-border rounded-sm bg-background">
                <span className="eyebrow">Hâlâ aklınızda mı?</span>
                <p className="font-display text-xl text-primary mt-3 mb-5 leading-snug">
                  Bize bir telefon kadar yakınsınız.
                </p>
                <Button asChild variant="leaf" className="w-full">
                  <a href="tel:+902126951212">
                    <Phone size={14} />
                    (0212) 695 12 12
                  </a>
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={150} className="lg:col-span-8">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem
                  key={f.q}
                  value={`item-${i}`}
                  className="border-b border-border/70 last:border-b-0"
                >
                  <AccordionTrigger className="text-left py-5 md:py-6 hover:no-underline group gap-3">
                    <span className="flex items-baseline gap-3 sm:gap-5 flex-1 min-w-0">
                      <span className="font-display italic text-accent/60 text-sm w-6 sm:w-8 flex-shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-base sm:text-lg md:text-xl text-primary group-hover:text-accent transition-colors leading-snug">
                        {f.q}
                      </span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 md:pb-6">
                    <p className="text-foreground/70 leading-relaxed text-sm sm:text-base pl-9 sm:pl-13" style={{ paddingLeft: "2.25rem" }}>
                      {f.a}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            {/* Mobile contact CTA */}
            <Reveal delay={250}>
              <div className="lg:hidden mt-10 p-6 border border-border rounded-sm bg-background">
                <span className="eyebrow">Hâlâ aklınızda mı?</span>
                <p className="font-display text-lg text-primary mt-2 mb-4 leading-snug">
                  Bize bir telefon kadar yakınsınız.
                </p>
                <Button asChild variant="leaf" className="w-full">
                  <a href="tel:+902126951212">
                    <Phone size={14} />
                    (0212) 695 12 12
                  </a>
                </Button>
              </div>
            </Reveal>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
