import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState, type PointerEvent as RPointerEvent, type WheelEvent } from 'react';
import { IconArrowLeft, IconArrowRight, IconArrowUpRight, IconX } from '@tabler/icons-react';
import { otherTreatments, treatments, type Treatment } from '../data/clinic';
import { tx, useLang } from '../i18n';
import { Button, Reveal, ease } from '../components/ui';
import { useBooking } from '../components/booking-store';

function useWidth() {
  const [w, setW] = useState(typeof window === 'undefined' ? 1200 : window.innerWidth);
  useEffect(() => {
    const on = () => setW(window.innerWidth);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return w;
}

function Media({ tr, zoom }: { tr: Treatment; zoom?: boolean }) {
  const reduce = useReducedMotion();
  if (tr.video)
    return (
      <video
        src={tr.video}
        poster="/media/videos/odontopediatria-sorriso-crianca-poster.webp"
        muted
        loop
        playsInline
        autoPlay={!reduce}
        preload="none"
        className="absolute inset-0 h-full w-full object-cover object-top"
      />
    );
  return (
    <img
      src={tr.image}
      alt=""
      loading="lazy"
      draggable={false}
      className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1.6s] ease-premium ${zoom ? 'scale-[1.05]' : ''}`}
    />
  );
}

export function Treatments() {
  const { t } = useLang();
  const { book } = useBooking();
  const w = useWidth();
  const n = treatments.length;
  const [idx, setIdx] = useState(0);
  const [open, setOpen] = useState<Treatment | null>(null);

  const mobile = w < 640;
  const cardW = mobile ? Math.min(w * 0.7, 290) : w < 1024 ? 300 : 330;
  const spacing = cardW * (mobile ? 0.72 : 0.8);
  const go = (d: number) => setIdx((i) => (((i + d) % n) + n) % n);

  // ---- arrastar ao vivo (rato e dedo) ----
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.35 });
  const [dragPx, setDragPx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const drag = useRef({ x0: 0, last: 0, t: 0, v: 0, moved: false });

  const onPointerDown = (e: RPointerEvent) => {
    if (e.button !== 0) return;
    drag.current = { x0: e.clientX, last: e.clientX, t: performance.now(), v: 0, moved: false };
    setDragging(true);
    const move = (ev: PointerEvent) => {
      const now = performance.now();
      const dx = ev.clientX - drag.current.x0;
      drag.current.v = (ev.clientX - drag.current.last) / Math.max(1, now - drag.current.t); // px/ms
      drag.current.last = ev.clientX;
      drag.current.t = now;
      if (Math.abs(dx) > 6) drag.current.moved = true;
      setDragPx(dx);
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      const dx = drag.current.last - drag.current.x0;
      const projected = dx + drag.current.v * 180; // inércia
      const steps = Math.round(-projected / spacing);
      if (steps) go(Math.max(-4, Math.min(4, steps)));
      setDragPx(0);
      setDragging(false);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  };

  // ---- teclado: ← → quando a secção está visível ----
  useEffect(() => {
    if (!inView || open) return;
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        go(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        go(-1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, open]);

  // ---- trackpad: gesto horizontal ----
  const wheelAt = useRef(0);
  const onWheel = (e: WheelEvent) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 12) return;
    const now = performance.now();
    if (now - wheelAt.current < 450) return;
    wheelAt.current = now;
    go(e.deltaX > 0 ? 1 : -1);
  };

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const current = treatments[idx];

  return (
    <section id="tratamentos" ref={sectionRef} className="relative overflow-hidden bg-stone-50 py-24 sm:py-32">
      <div className="wrap flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <Reveal>
            <p className="eyebrow">{t(tx.treatments.label)}</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="h2 mt-5">{t(tx.treatments.title)}</h2>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="flex items-center gap-5">
          <span className="text-[13px] tabular-nums text-muted">
            <span className="text-ink">{String(idx + 1).padStart(2, '0')}</span> / {String(n).padStart(2, '0')}
          </span>
          <div className="flex gap-2">
            {[
              { d: -1, I: IconArrowLeft, l: 'Anterior' },
              { d: 1, I: IconArrowRight, l: 'Seguinte' },
            ].map(({ d, I, l }) => (
              <button
                key={l}
                onClick={() => go(d)}
                aria-label={l}
                className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 text-ink transition-colors duration-300 hover:border-petrol hover:bg-petrol hover:text-white"
              >
                <I size={18} stroke={1.5} />
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      {/* leque */}
      <div
        className={`relative mt-14 h-[460px] touch-pan-y select-none sm:h-[520px] ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        style={{ perspective: 1600 }}
        onPointerDown={onPointerDown}
        onWheel={onWheel}
        onDragStart={(e) => e.preventDefault()}
        aria-roledescription="carrossel"
        aria-label={t(tx.treatments.label)}
      >
        {treatments.map((tr, i) => {
          let base = i - idx;
          if (base > n / 2) base -= n;
          if (base < -n / 2) base += n;
          const off = base + dragPx / spacing;
          const a = Math.abs(off);
          const visible = a <= (mobile ? 1.6 : 3.4);
          const active = Math.abs(off) < 0.5;
          const isCurrent = base === 0;
          return (
            <motion.article
              key={tr.id}
              className="absolute left-1/2 top-2 origin-bottom"
              style={{ width: cardW, marginLeft: -cardW / 2, zIndex: Math.round(100 - a * 10) }}
              initial={false}
              animate={{
                x: off * spacing,
                y: a * a * 10 + a * 6,
                rotateZ: off * 5,
                rotateY: off * -8,
                scale: 1 - a * 0.07,
                opacity: visible ? 1 : 0,
              }}
              transition={dragging ? { duration: 0 } : { type: 'spring', stiffness: 110, damping: 22, mass: 1 }}
              aria-hidden={!visible}
            >
              <div
                role="button"
                tabIndex={visible ? 0 : -1}
                onClick={() => {
                  if (drag.current.moved) return; // foi um arrasto, não um clique
                  if (isCurrent) setOpen(tr);
                  else setIdx(i);
                }}
                onKeyDown={(e) => e.key === 'Enter' && (isCurrent ? setOpen(tr) : setIdx(i))}
                className="group relative aspect-[3/4] overflow-hidden rounded-[22px] bg-ink shadow-float"
                aria-label={t(tr.title)}
              >
                <Media tr={tr} zoom={active} />
                <div className={`absolute inset-0 bg-gradient-to-t ${tr.video ? 'from-black/90 via-black/40' : 'from-black/80 via-black/15'} to-transparent`} />
                <div className={`absolute inset-0 bg-stone-50/50 transition-opacity duration-700 ${active ? 'opacity-0' : 'opacity-100'}`} />
                <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white text-ink transition-transform duration-500 ease-premium group-hover:rotate-45">
                  <IconArrowUpRight size={18} stroke={1.6} />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-6 text-left text-white">
                  <h3 className="text-[1.45rem] font-normal leading-tight tracking-tighter2">{t(tr.title)}</h3>
                  <p className="mt-1.5 text-[13.5px] leading-snug text-white/75">{t(tr.short)}</p>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      <div className="wrap mt-6 text-center">
        <AnimatePresence mode="wait">
          <motion.button
            key={current.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35 }}
            onClick={() => setOpen(current)}
            className="inline-flex items-center gap-2 text-[14px] font-medium text-petrol underline-offset-4 hover:underline"
          >
            {t(tx.treatments.more)} — {t(current.title)}
          </motion.button>
        </AnimatePresence>

        <Reveal className="mx-auto mt-14 max-w-4xl border-t border-line pt-8">
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-muted">{t(tx.treatments.also)}</p>
          <p className="mt-3 text-[15px] leading-relaxed text-ink/80">{otherTreatments.map((o) => t(o)).join('  ·  ')}</p>
        </Reveal>
      </div>

      {/* detalhe */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-end justify-center bg-black/50 backdrop-blur-sm sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            data-lenis-prevent
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={t(open.title)}
              onClick={(e) => e.stopPropagation()}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              transition={{ duration: 0.55, ease }}
              className="relative grid max-h-[92svh] w-full max-w-[960px] overflow-auto rounded-t-3xl bg-paper sm:grid-cols-2 sm:rounded-3xl"
            >
              <div className="relative aspect-[4/3] sm:aspect-auto sm:min-h-[520px]">
                <Media tr={open} />
              </div>
              <div className="flex flex-col p-7 sm:p-11">
                <p className="eyebrow">{t(tx.treatments.label)}</p>
                <h3 className="mt-5 text-[2.1rem] font-light leading-tight tracking-tighter2">{t(open.title)}</h3>
                <p className="mt-2 text-[15px] text-petrol">{t(open.short)}</p>
                <p className="mt-6 text-[15.5px] leading-[1.75] text-muted">{t(open.text)}</p>
                <div className="mt-auto pt-10">
                  <Button
                    onClick={() => {
                      const id = open.id;
                      setOpen(null);
                      window.setTimeout(() => book(id), 300);
                    }}
                  >
                    {t(tx.treatments.book)}
                  </Button>
                </div>
              </div>
              <button
                onClick={() => setOpen(null)}
                className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/95 text-ink shadow-card transition-transform hover:rotate-90"
                aria-label={t(tx.treatments.close)}
              >
                <IconX size={18} stroke={1.6} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
