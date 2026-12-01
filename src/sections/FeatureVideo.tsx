import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { tx, useLang } from '../i18n';
import { Button, CheckIcon, Reveal, SoundIcon, SplitWords, ease } from '../components/ui';
import { useBooking } from '../components/booking-store';

/** Vídeo vertical que toca sozinho quando aparece (sem som) e pausa quando sai do ecrã. */
export function AutoVideo({
  src,
  poster,
  className = '',
  label,
}: {
  src: string;
  poster: string;
  className?: string;
  label: string;
}) {
  const { t } = useLang();
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { margin: '-20% 0px -20% 0px' });
  const reduce = useReducedMotion();
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (inView && !reduce) v.play().catch(() => {});
    else v.pause();
  }, [inView, reduce]);

  return (
    <div className={`group relative overflow-hidden bg-ink ${className}`}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted={muted}
        loop
        playsInline
        preload="none"
        aria-label={label}
        onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime / (e.currentTarget.duration || 1))}
        className="h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ink/50 to-transparent" />
      <div className="absolute inset-x-4 top-4 h-[3px] overflow-hidden rounded-full bg-white/25">
        <div className="h-full rounded-full bg-white" style={{ width: `${progress * 100}%` }} />
      </div>
      <button
        onClick={() => {
          const v = ref.current;
          setMuted((m) => !m);
          if (v && v.paused) v.play().catch(() => {});
        }}
        className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-white/90 py-2 pl-3 pr-4 text-[12.5px] font-semibold text-ink shadow-soft backdrop-blur transition-all hover:bg-mint"
        aria-pressed={!muted}
      >
        <SoundIcon on={!muted} className="h-4 w-4" />
        {muted ? t(tx.feature.sound) : t(tx.feature.mute)}
      </button>
    </div>
  );
}

export function FeatureVideo() {
  const { t } = useLang();
  const { book } = useBooking();
  return (
    <section id="destaque" className="relative px-3 pt-6 sm:px-5">
      <div className="noise relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] bg-petrol text-sand-50 sm:rounded-5xl">
        <div className="pointer-events-none absolute -left-32 top-1/4 h-[520px] w-[520px] rounded-full bg-petrol-500/50 blur-[130px]" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-[400px] w-[400px] rounded-full bg-mint/20 blur-[120px]" />

        <div className="container-x relative grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: -2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 1.1, ease }}
            className="relative mx-auto w-full max-w-[360px]"
          >
            <div className="absolute -inset-3 rounded-[2.6rem] border border-white/10" />
            <AutoVideo
              src="/media/videos/video-destaque.mp4"
              poster="/media/videos/video-destaque-poster.webp"
              label="Higiene Oral GBT na Dental House"
              className="aspect-[9/16] rounded-[2.2rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,.6)]"
            />
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease, delay: 0.4 }}
              className="absolute -right-4 top-16 hidden rounded-2xl bg-sand-50 px-4 py-3 text-ink shadow-lift sm:block lg:-right-16"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">EMS · Swiss</p>
              <p className="font-display text-xl">Guided Biofilm Therapy</p>
            </motion.div>
          </motion.div>

          <div>
            <Reveal>
              <span className="tag tag-light">{t(tx.feature.tag)}</span>
            </Reveal>
            <h2 className="h2 mt-6">
              <SplitWords text={t(tx.feature.title)} className="block" />
              <SplitWords text={t(tx.feature.title2)} className="block italic text-mint" delay={0.15} />
            </h2>
            <Reveal delay={0.1}>
              <p className="mt-7 max-w-xl text-[16.5px] leading-relaxed text-sand-100/75">{t(tx.feature.text)}</p>
            </Reveal>
            <ul className="mt-8 space-y-3">
              {tx.feature.points.map((p, i) => (
                <Reveal key={i} delay={0.15 + i * 0.08}>
                  <li className="flex items-center gap-3 text-[15.5px]">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-mint/15 text-mint">
                      <CheckIcon className="h-4 w-4" />
                    </span>
                    {t(p)}
                  </li>
                </Reveal>
              ))}
            </ul>
            <Reveal delay={0.4} className="mt-10">
              <Button variant="mint" size="lg" onClick={() => book('gbt')}>
                {t(tx.treatments.book)}
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
