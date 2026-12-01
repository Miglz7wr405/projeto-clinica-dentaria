import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { otherTreatments, treatments, type Treatment } from '../data/clinic';
import { tx, useLang } from '../i18n';
import { ArrowUpRight, Button, ChevronLeft, ChevronRight, Reveal, SplitWords, ease } from '../components/ui';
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

function CardMedia({ tr, active }: { tr: Treatment; active: boolean }) {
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
        className="absolute inset-0 h-full w-full object-cover"
      />
    );
  return (
    <img
      src={tr.image}
      alt=""
      loading="lazy"
      draggable={false}
      className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-out ${active ? 'scale-105' : 'scale-100'}`}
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
  const cardW = mobile ? Math.min(w * 0.68, 280) : w < 1024 ? 290 : 320;
  const spacing = cardW * (mobile ? 0.7 : 0.78);

  const go = (d: number) => setIdx((i) => (i + d + n) % n);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <section id="tratamentos" className="relative px-3 sm:px-5">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] bg-sand-100 py-20 sm:rounded-5xl sm:py-24">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-mint/25 blur-[140px]" />

        <div className="container-x relative text-center">
          <Reveal>
            <span className="tag">{t(tx.treatments.tag)}</span>
          </Reveal>
          <SplitWords as="h2" text={t(tx.treatments.title)} className="h2 mx-auto mt-6 max-w-3xl" />
          <Reveal delay={0.15} className="mt-8 flex justify-center gap-2">
            <button
              onClick={() => go(-1)}
              className="grid h-11 w-14 place-items-center rounded-full bg-petrol text-sand-50 transition-all hover:-translate-x-0.5 hover:bg-petrol-600"
              aria-label="Anterior"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => go(1)}
              className="grid h-11 w-14 place-items-center rounded-full bg-petrol text-sand-50 transition-all hover:translate-x-0.5 hover:bg-petrol-600"
              aria-label="Seguinte"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </Reveal>
        </div>

        {/* Leque de cartões */}
        <motion.div
          className="relative mt-10 h-[440px] cursor-grab touch-pan-y active:cursor-grabbing sm:h-[500px]"
          style={{ perspective: 1400 }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.15}
          onDragEnd={(_, info) => {
            if (info.offset.x < -50 || info.velocity.x < -400) go(1);
            else if (info.offset.x > 50 || info.velocity.x > 400) go(-1);
          }}
        >
          {treatments.map((tr, i) => {
            let off = i - idx;
            if (off > n / 2) off -= n;
            if (off < -n / 2) off += n;
            const a = Math.abs(off);
            const visible = a <= (mobile ? 2 : 3);
            const active = off === 0;
            return (
              <motion.article
                key={tr.id}
                className="absolute left-1/2 top-4 origin-bottom"
                style={{ width: cardW, marginLeft: -cardW / 2, zIndex: 20 - a, transformStyle: 'preserve-3d' }}
                initial={false}
                animate={{
                  x: off * spacing,
                  y: a * a * 12 + a * 8,
                  rotateZ: off * 7,
                  rotateY: off * -10,
                  scale: 1 - a * 0.08,
                  opacity: visible ? 1 - a * 0.12 : 0,
                }}
                transition={{ type: 'spring', stiffness: 120, damping: 20, mass: 0.9 }}
                aria-hidden={!visible}
              >
                <div
                  role="button"
                  tabIndex={visible ? 0 : -1}
                  onClick={() => (active ? setOpen(tr) : setIdx(i))}
                  onKeyDown={(e) => e.key === 'Enter' && (active ? setOpen(tr) : setIdx(i))}
                  className={`group relative aspect-[3/4] overflow-hidden rounded-[1.9rem] bg-petrol shadow-lift ring-1 ring-black/5 transition-shadow duration-500 ${
                    active ? 'shadow-glow' : ''
                  }`}
                  aria-label={t(tr.title)}
                >
                  <CardMedia tr={tr} active={active} />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent" />
                  <div className={`absolute inset-0 bg-ink/30 transition-opacity duration-500 ${active ? 'opacity-0' : 'opacity-100'}`} />

                  <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-ink shadow-soft transition-all duration-500 group-hover:rotate-45 group-hover:bg-mint">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                  <span className="absolute left-4 top-4 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-6 text-left">
                    <h3 className="font-display text-[1.65rem] font-normal leading-tight text-white">{t(tr.title)}</h3>
                    <p className="mt-1.5 text-[13.5px] leading-snug text-white/75">{t(tr.short)}</p>
                    <motion.span
                      initial={false}
                      animate={{ opacity: active ? 1 : 0, y: active ? 0 : 8 }}
                      transition={{ duration: 0.4 }}
                      className="mt-4 inline-flex items-center gap-2 text-[13px] font-semibold text-mint"
                    >
                      {t(tx.treatments.more)} →
                    </motion.span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* pontos */}
        <div className="relative mt-4 flex justify-center gap-1.5">
          {treatments.map((tr, i) => (
            <button
              key={tr.id}
              onClick={() => setIdx(i)}
              className={`h-1.5 rounded-full transition-all duration-500 ${i === idx ? 'w-8 bg-petrol' : 'w-1.5 bg-petrol/25 hover:bg-petrol/50'}`}
              aria-label={t(tr.title)}
            />
          ))}
        </div>

        <Reveal className="container-x relative mt-12">
          <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-2">
            <span className="mr-2 text-[12px] font-bold uppercase tracking-[0.14em] text-muted">{t(tx.treatments.also)}</span>
            {otherTreatments.map((o) => (
              <span key={o.pt} className="rounded-full border border-ink/10 bg-white/70 px-3.5 py-1.5 text-[13px] font-medium text-ink/80">
                {t(o)}
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Painel de detalhe */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/60 p-0 backdrop-blur-md sm:items-center sm:p-6"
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
              initial={{ y: 60, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.6, ease }}
              className="grid max-h-[92svh] w-full max-w-4xl overflow-auto rounded-t-[2rem] bg-sand-50 shadow-lift sm:grid-cols-2 sm:rounded-[2rem]"
            >
              <div className="relative aspect-[4/3] sm:aspect-auto sm:min-h-[460px]">
                <CardMedia tr={open} active />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
              </div>
              <div className="flex flex-col p-7 sm:p-10">
                <span className="tag w-fit">{t(tx.treatments.tag)}</span>
                <h3 className="mt-5 font-display text-4xl font-light leading-tight">{t(open.title)}</h3>
                <p className="mt-2 font-display text-lg italic text-petrol-500">{t(open.short)}</p>
                <p className="mt-5 text-[15.5px] leading-relaxed text-muted">{t(open.text)}</p>
                <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
                  <Button
                    onClick={() => {
                      const id = open.id;
                      setOpen(null);
                      setTimeout(() => book(id), 300);
                    }}
                  >
                    {t(tx.treatments.book)}
                  </Button>
                  <button onClick={() => setOpen(null)} className="px-3 py-2 text-[14px] font-semibold text-muted hover:text-ink">
                    {t(tx.treatments.close)}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
