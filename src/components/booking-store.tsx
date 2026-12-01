import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';

type Lenisish = { scrollTo: (t: string | HTMLElement, o?: { offset?: number; duration?: number }) => void };

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = (window as unknown as { __lenis?: Lenisish }).__lenis;
  if (lenis) lenis.scrollTo(el, { offset: -24, duration: 1.4 });
  else el.scrollIntoView({ behavior: 'smooth' });
}

type Ctx = { treatment: string | null; book: (id?: string | null) => void; setTreatment: (id: string | null) => void };
const BookingCtx = createContext<Ctx>({ treatment: null, book: () => {}, setTreatment: () => {} });

export function BookingProvider({ children }: { children: ReactNode }) {
  const [treatment, setTreatment] = useState<string | null>(null);
  const book = useCallback((id?: string | null) => {
    if (id !== undefined) setTreatment(id);
    scrollToId('marcacao');
  }, []);
  return <BookingCtx.Provider value={{ treatment, book, setTreatment }}>{children}</BookingCtx.Provider>;
}

export const useBooking = () => useContext(BookingCtx);
