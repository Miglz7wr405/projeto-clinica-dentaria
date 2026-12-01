import { AnimatePresence, animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { beforeAfter } from '../data/clinic';
import { tx, useLang } from '../i18n';
import { Reveal, SplitWords, ease } from '../components/ui';

function Compare({ id }: { id: string }) {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-20%' });
  const reduce = useReducedMotion();
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);
  const touched = useRef(false);

  // pequena demonstração automática na primeira vez que aparece
  useEffect(() => {
    if (!inView || reduce || touched.current) return;
    const c = animate(50, [22, 78, 50], {
      duration: 2.6,
      ease: 'easeInOut',
      delay: 0.4,
      onUpdate: (v: number) => {
        if (!touched.current) setPos(v);
      },
    });
    return () => c.stop();
  }, [inView, reduce]);

  const setFrom = (e: PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)));
  };

  return (
    <div
      ref={ref}
      className="relative aspect-[1080/565] w-full touch-pan-y select-none overflow-hidden rounded-4xl bg-ink shadow-lift"
      onPointerDown={(e) => {
        dragging.current = true;
        touched.current = true;
        (e.target as Element).setPointerCapture?.(e.pointerId);
        setFrom(e);
      }}
      onPointerMove={(e) => dragging.current && setFrom(e)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
      role="slider"
      aria-label={`${t(tx.results.before)} / ${t(tx.results.after)}`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pos)}
      tabIndex={0}
      onKeyDown={(e) => {
        touched.current = true;
        if (e.key === 'ArrowLeft') setPos((p) => Math.max(0, p - 5));
        if (e.key === 'ArrowRight') setPos((p) => Math.min(100, p + 5));
      }}
    >
      <img src={`/media/antes-depois/${id}-depois.webp`} alt={t(tx.results.after)} className="absolute inset-0 h-full w-full object-cover" draggable={false} />
      <img
        src={`/media/antes-depois/${id}-antes.webp`}
        alt={t(tx.results.before)}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        draggable={false}
      />
      <span className="absolute left-4 top-4 rounded-full bg-ink/60 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur">
        {t(tx.results.before)}
      </span>
      <span className="absolute right-4 top-4 rounded-full bg-mint/90 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-ink backdrop-blur">
        {t(tx.results.after)}
      </span>
      <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
        <div className="absolute inset-y-0 -ml-px w-[2px] bg-white/90 shadow-[0_0_20px_rgba(255,255,255,.6)]" />
        <div className="absolute top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-petrol shadow-lift">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
            <path d="m9 7-5 5 5 5M15 7l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}

const moreCases = [
  'antes-depois-ortodontia-1',
  'antes-depois-disjuncao-maxilar-1-sorriso',
  'antes-depois-ortodontia-3-frontal',
  'antes-depois-disjuncao-maxilar-2-frontal',
  'antes-depois-ortodontia-2-lateral',
  'antes-depois-disjuncao-maxilar-3-oclusal',
];

export function Results() {
  const { t } = useLang();
  const [i, setI] = useState(0);

  return (
    <section id="resultados" className="relative py-20 sm:py-28">
      <div className="container-x">
        <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Reveal>
              <span className="tag">{t(tx.results.tag)}</span>
            </Reveal>
            <SplitWords as="h2" text={t(tx.results.title)} className="h2 mt-6" />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-md text-[16px] leading-relaxed text-muted lg:ml-auto">{t(tx.results.text)}</p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_220px]">
          <Reveal>
            <AnimatePresence mode="wait">
              <motion.div
                key={beforeAfter[i]}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.5, ease }}
              >
                <Compare id={beforeAfter[i]} />
              </motion.div>
            </AnimatePresence>
          </Reveal>

          <div className="no-scrollbar flex gap-3 overflow-x-auto lg:flex-col lg:overflow-visible">
            {beforeAfter.map((id, k) => (
              <button
                key={id}
                onClick={() => setI(k)}
                className={`group relative shrink-0 overflow-hidden rounded-2xl transition-all duration-500 lg:w-full ${
                  k === i ? 'ring-2 ring-petrol ring-offset-2 ring-offset-sand-50' : 'opacity-60 hover:opacity-100'
                }`}
                aria-label={`${t(tx.results.case)} ${k + 1}`}
                aria-pressed={k === i}
              >
                <img
                  src={`/media/antes-depois/${id}-depois.webp`}
                  alt=""
                  loading="lazy"
                  className="h-20 w-32 object-cover transition-transform duration-700 group-hover:scale-110 lg:h-[72px] lg:w-full"
                />
                <span className="absolute bottom-1.5 left-2 text-[10.5px] font-bold uppercase tracking-wider text-white drop-shadow">
                  {t(tx.results.case)} {k + 1}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* mais casos (Instagram) */}
      <div className="mt-14">
        <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:px-6 lg:px-[max(2.5rem,calc((100vw-1320px)/2+2.5rem))]">
          {moreCases.map((c, k) => (
            <motion.figure
              key={c}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5%' }}
              transition={{ duration: 0.8, ease, delay: k * 0.06 }}
              className="group w-[68vw] max-w-[300px] shrink-0 snap-start overflow-hidden rounded-3xl bg-white shadow-soft"
            >
              <img
                src={`/media/instagram/${c}.webp`}
                alt={`${t(tx.results.case)} — Dental House`}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.04]"
              />
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
