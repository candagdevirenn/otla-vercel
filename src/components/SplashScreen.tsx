import { useEffect, useState } from "react";
import logo from "@/assets/logo.png";

export const SplashScreen = () => {
  const [hidden, setHidden] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const fadeTimer = setTimeout(() => setFading(true), 2200);
    const hideTimer = setTimeout(() => {
      setHidden(true);
      document.body.style.overflow = "";
    }, 3200);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
      document.body.style.overflow = "";
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-primary transition-opacity duration-1000 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-[0.05]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle at 25% 25%, hsl(var(--accent)) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      {/* Top corner ornaments */}
      <div className="absolute top-5 left-5 md:top-8 md:left-8 w-8 h-8 md:w-12 md:h-12 border-l border-t border-accent/30" />
      <div className="absolute top-5 right-5 md:top-8 md:right-8 w-8 h-8 md:w-12 md:h-12 border-r border-t border-accent/30" />
      <div className="absolute bottom-5 left-5 md:bottom-8 md:left-8 w-8 h-8 md:w-12 md:h-12 border-l border-b border-accent/30" />
      <div className="absolute bottom-5 right-5 md:bottom-8 md:right-8 w-8 h-8 md:w-12 md:h-12 border-r border-b border-accent/30" />

      <div className="relative flex flex-col items-center px-6">
        {/* Logo with glow */}
        <div className="relative animate-fade-in opacity-0" style={{ animationDelay: "0.2s" }}>
          <div className="absolute inset-0 bg-accent/20 blur-3xl rounded-full scale-110 animate-pulse" />
          <img
            src={logo}
            alt="Çotla Cafe Garden"
            className="relative w-32 sm:w-40 md:w-52 h-auto"
            style={{ filter: "brightness(0) invert(1)" }}
          />
        </div>

        {/* Tagline */}
        <div className="mt-6 md:mt-8 text-center animate-fade-in opacity-0" style={{ animationDelay: "1s" }}>
          <p className="font-display italic text-background/80 text-base sm:text-lg md:text-xl tracking-wide">
            Şehrin içinde saklı bir bahçe
          </p>
        </div>

        {/* Loading line */}
        <div className="mt-10 md:mt-12 w-40 sm:w-48 h-px bg-background/10 overflow-hidden">
          <div
            className="h-full bg-gradient-gold"
            style={{
              animation: "splash-load 2.2s cubic-bezier(0.4, 0, 0.2, 1) forwards",
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes splash-load {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  );
};
