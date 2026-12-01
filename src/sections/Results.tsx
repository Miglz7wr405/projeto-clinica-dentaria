import { AnimatePresence, animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { IconArrowsHorizontal } from '@tabler/icons-react';
import { beforeAfter } from '../data/clinic';
import { tx, useLang } from '../i18n';
import { Reveal, ease } from '../components/ui';

function Compare({ id }: { id: string }) {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-20%' });
  const reduce = useReducedMotion();
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);
  const touched = useRef(false);

  useEffect(() => {
    if (!inView || reduce || touched.current) return;
    const c = animate(50, [30, 70, 50], {
      duration: 2.4,
      ease: 'easeInOut',
      delay: 0.5,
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
      className="relative aspect-[1080/565] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-2xl bg-ink"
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
      <span className="absolute left-4 top-4 rounded-full bg-black/45 px-3 py-1.5 text-[12px] font-medium text-white backdrop-blur-md">{t(tx.results.before)}</span>
      <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[12px] font-medium text-ink backdrop-blur-md">{t(tx.results.after)}</span>
      <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
        <div className="absolute inset-y-0 -ml-px w-[2px] bg-white" />
        <div className="absolute top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-float">
          <IconArrowsHorizontal size={18} stroke={1.6} />
        </div>
      </div>
    </div>
  );
}

export function Results() {
  const { t } = useLang();
  const [i, setI] = useState(0);
  return (
    <section id="resultados" className="relative py-24 sm:py-32">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <p className="eyebrow">{t(tx.results.label)}</p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="h2 mt-5">{t(tx.results.title)}</h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="text-[15px] text-muted">{t(tx.results.text)}</p>
          </Reveal>
        </div>

        <Reveal className="mt-12">
          <AnimatePresence mode="wait">
            <motion.div key={beforeAfter[i]} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, ease }}>
              <Compare id={beforeAfter[i]} />
            </motion.div>
          </AnimatePresence>
        </Reveal>

        <div className="no-scrollbar mt-4 flex gap-3 overflow-x-auto sm:grid sm:grid-cols-5">
          {beforeAfter.map((id, k) => (
            <button
              key={id}
              onClick={() => setI(k)}
              aria-pressed={k === i}
              className="group w-[38%] shrink-0 text-left sm:w-auto"
            >
              <span className={`block overflow-hidden rounded-xl transition-opacity duration-500 ${k === i ? 'opacity-100' : 'opacity-50 group-hover:opacity-80'}`}>
                <img src={`/media/antes-depois/${id}-depois.webp`} alt="" loading="lazy" className="aspect-[16/8] w-full object-cover" />
              </span>
              <span className="mt-2 flex items-center gap-2 text-[12.5px] text-muted">
                <span className={`h-px transition-all duration-500 ${k === i ? 'w-6 bg-petrol' : 'w-3 bg-ink/25'}`} />
                {t(tx.results.case)} {String(k + 1).padStart(2, '0')}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
