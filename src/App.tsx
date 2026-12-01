import { useEffect } from 'react';
import Lenis from 'lenis';
import { LangProvider } from './i18n';
import { BookingProvider } from './components/booking-store';
import { Header } from './sections/Header';
import { Hero } from './sections/Hero';
import { About, Marquee } from './sections/About';
import { Treatments } from './sections/Treatments';
import { FeatureVideo } from './sections/FeatureVideo';
import { Rehab } from './sections/Rehab';
import { Results } from './sections/Results';
import { Team } from './sections/Team';
import { Reviews, Tips } from './sections/Reviews';
import { Booking } from './sections/Booking';
import { Contact, FloatingActions, Footer } from './sections/Contact';

function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    let id = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, []);
}

export default function App() {
  useSmoothScroll();
  return (
    <LangProvider>
      <BookingProvider>
        <Header />
        <main>
          <Hero />
          <Marquee />
          <About />
          <Treatments />
          <FeatureVideo />
          <Rehab />
          <Results />
          <Team />
          <Reviews />
          <Tips />
          <Booking />
          <Contact />
        </main>
        <Footer />
        <FloatingActions />
      </BookingProvider>
    </LangProvider>
  );
}
