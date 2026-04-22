import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Menu } from "@/components/Menu";
import { Moments } from "@/components/Moments";
import { Gallery } from "@/components/Gallery";
import { Awards } from "@/components/Awards";
import { Reviews } from "@/components/Reviews";
import { Events } from "@/components/Events";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { SplashScreen } from "@/components/SplashScreen";

const Index = () => {
  return (
    <>
      <SplashScreen />
      <main className="min-h-screen bg-background">
        <Navbar />
        <Hero />
        <Stats />
        <About />
        <Experience />
        <Menu />
        <Moments />
        <Gallery />
        <Awards />
        <Reviews />
        <Events />
        <Faq />
        <Contact />
        <Footer />
        <FloatingActions />
      </main>
    </>
  );
};

export default Index;
