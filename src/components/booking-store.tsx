import { createContext, lazy, Suspense, useCallback, useContext, useState, type ReactNode } from 'react';

type Lenisish = { scrollTo: (t: string | HTMLElement, o?: { offset?: number; duration?: number }) => void };

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = (window as unknown as { __lenis?: Lenisish }).__lenis;
  if (lenis) lenis.scrollTo(el, { offset: -24, duration: 1.4 });
  else el.scrollIntoView({ behavior: 'smooth' });
}

type Ctx = {
  treatment: string | null;
  setTreatment: (id: string | null) => void;
  isOpen: boolean;
  /** Abre a marcação em ecrã grande; com `id`, o tratamento já vem escolhido. */
  book: (id?: string | null) => void;
  close: () => void;
};

const BookingCtx = createContext<Ctx>({
  treatment: null,
  setTreatment: () => {},
  isOpen: false,
  book: () => {},
  close: () => {},
});

const BookingModal = lazy(() => import('../sections/Booking').then((m) => ({ default: m.BookingModal })));

export function BookingProvider({ children }: { children: ReactNode }) {
  const [treatment, setTreatment] = useState<string | null>(null);
  const [isOpen, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const book = useCallback((id?: string | null) => {
    if (id !== undefined) setTreatment(id);
    setMounted(true);
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);

  return (
    <BookingCtx.Provider value={{ treatment, setTreatment, isOpen, book, close }}>
      {children}
      {/* fica montado depois da primeira abertura, para não perder o que a pessoa já preencheu */}
      {mounted && (
        <Suspense fallback={null}>
          <BookingModal />
        </Suspense>
      )}
    </BookingCtx.Provider>
  );
}

export const useBooking = () => useContext(BookingCtx);
