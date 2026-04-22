import { MessageCircle } from "lucide-react";

export const FloatingActions = () => {
  return (
    <a
      href="https://wa.me/902126951212?text=Merhaba%2C%20Çotla%20Cafe%20Garden%20hakkında%20bilgi%20almak%20istiyorum."
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp ile iletişim"
      className="fixed bottom-5 right-5 md:bottom-8 md:right-8 z-40 group"
      style={{ bottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
      <span className="relative flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#25D366] text-white shadow-elegant hover:scale-110 active:scale-95 transition-transform duration-300">
        <MessageCircle size={24} className="fill-white" />
      </span>
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap bg-foreground text-background text-xs uppercase tracking-[0.2em] px-3 py-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none hidden md:block">
        WhatsApp
      </span>
    </a>
  );
};
