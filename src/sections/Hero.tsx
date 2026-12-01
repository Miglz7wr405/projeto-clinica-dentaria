import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { clinic } from '../data/clinic';
import { tx, useLang } from '../i18n';
import { Button, Counter, GoogleG, Stars, ease } from '../components/ui';
import { scrollToId, useBooking } from '../components/booking-store';
import { VideoCard, videos } from '../components/Video';

export function Hero() {
  const { t } = useLang();
  const { book } = useBooking();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0]);

  const words = t(tx.hero.title).split(' ');

  return (
    <section id="topo" ref={ref} className="relative min-h-[100svh] overflow-hidden bg-ink text-white">
      <motion.div style={{ y }} className="absolute inset-0">
        <motion.img
          src="/media/galeria/109-2J9A3169.webp"
          alt="Médicos dentistas da Dental House em consulta"
          className="h-full w-full object-cover object-[38%_center] sm:object-[62%_center]"
          initial={{ scale: reduce ? 1 : 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.6, ease }}
          fetchPriority="high"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-black/5" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/45 to-transparent" />

      <motion.div style={{ opacity: fade }} className="wrap relative flex min-h-[100svh] flex-col justify-end pb-10 pt-32 sm:pb-14">
        <div className="max-w-[46rem]">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.5 }}
            className="eyebrow !text-white/75"
          >
            {t(tx.hero.eyebrow)}
          </motion.p>
          <h1 className="mt-6 text-[2.6rem] font-light leading-[1.02] tracking-tightest sm:text-[4rem] lg:text-[5rem]" aria-label={t(tx.hero.title)}>
            {words.map((w, i) => (
              <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-[0.1em] align-top" aria-hidden>
                <motion.span
                  className="inline-block"
                  initial={{ y: reduce ? 0 : '105%', opacity: reduce ? 0 : 1 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 1.1, ease, delay: 0.6 + i * 0.05 }}
                >
                  {w}
                  {i < words.length - 1 && ' '}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 1.05 }}
            className="mt-6 max-w-[32rem] text-[16.5px] leading-[1.65] text-white/80 sm:text-[18px]"
          >
            {t(tx.hero.lead)}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 1.2 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Button size="lg" variant="light" onClick={() => book()}>
              {t(tx.hero.cta)}
            </Button>
            <Button size="lg" variant="outlineLight" onClick={() => scrollToId('clinica')} arrow={false}>
              {t(tx.hero.cta2)}
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.5 }}
          className="mt-12 flex items-end justify-between gap-8 border-t border-white/20 pt-6 sm:mt-16"
        >
          <dl className="grid flex-1 grid-cols-3 gap-4 sm:max-w-[640px] sm:gap-10">
            <div>
              <dd className="text-[1.75rem] font-light leading-none tracking-tighter2 sm:text-[2.5rem]">
                <Counter to={clinic.years} suffix="+" />
              </dd>
              <dt className="mt-2 text-[12px] text-white/65 sm:text-[13px]">{t(tx.hero.years)}</dt>
            </div>
            <div>
              <dd className="text-[1.75rem] font-light leading-none tracking-tighter2 sm:text-[2.5rem]">
                <Counter to={clinic.patients} suffix="+" />
              </dd>
              <dt className="mt-2 text-[12px] text-white/65 sm:text-[13px]">{t(tx.hero.patients)}</dt>
            </div>
            <div>
              <dd className="flex items-center gap-2 text-[1.75rem] font-light leading-none tracking-tighter2 sm:text-[2.5rem]">
                <Counter to={clinic.rating} decimals={1} />
                <GoogleG className="hidden h-5 w-5 sm:block" />
              </dd>
              <dt className="mt-2 flex flex-wrap items-center gap-x-2 text-[12px] text-white/65 sm:text-[13px]">
                <Stars size={11} />
                <span>
                  {clinic.reviewsCount} {t(tx.hero.reviews)}
                </span>
              </dt>
            </div>
          </dl>
          <VideoCard video={videos.gbt} compact className="hidden aspect-[3/4] w-[132px] shrink-0 rounded-xl md:block lg:w-[150px]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
