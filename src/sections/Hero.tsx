import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { clinic, treatments } from '../data/clinic';
import { tx, useLang } from '../i18n';
import { Button, Counter, GoogleG, PlayIcon, Stars, ease } from '../components/ui';
import { scrollToId, useBooking } from '../components/booking-store';

export function Hero() {
  const { t } = useLang();
  const { book } = useBooking();
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '14%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.06]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-12%']);

  const chips = ['implantes', 'dentes-1-dia', 'facetas', 'alinhadores', 'gbt'];

  return (
    <section id="topo" ref={ref} className="relative px-3 pt-[84px] sm:px-5 sm:pt-[96px]">
      <div className="noise relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] bg-[radial-gradient(120%_120%_at_85%_10%,#F7F3EC_0%,#ECE4D7_45%,#E0D4C2_100%)] sm:rounded-5xl">
        {/* brilhos de fundo */}
        <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-mint/40 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-52 left-1/3 h-[420px] w-[420px] rounded-full bg-gold/20 blur-[120px]" />
        <svg
          className="pointer-events-none absolute -left-24 top-10 h-[620px] w-[620px] animate-spinSlow text-petrol/[0.07]"
          viewBox="0 0 200 200"
          aria-hidden
        >
          <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 6" />
          <circle cx="100" cy="100" r="70" fill="none" stroke="currentColor" strokeWidth="0.6" />
        </svg>

        <div className="relative grid min-h-[calc(100svh-110px)] grid-cols-1 lg:grid-cols-[1.05fr_1fr]">
          {/* Texto */}
          <motion.div style={{ y: textY }} className="relative z-10 flex flex-col justify-center px-6 pb-10 pt-10 sm:px-12 lg:py-16 lg:pl-16 lg:pr-0">
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.35 }}
              className="tag w-fit"
            >
              {t(tx.hero.eyebrow)}
            </motion.span>

            <h1 className="mt-6 font-display text-[3.05rem] font-light leading-[0.98] text-ink sm:text-[4.6rem] lg:text-[5.4rem] xl:text-[6rem]">
              {[t(tx.hero.title1), t(tx.hero.title2)].map((line, i) => (
                <span key={i} className="block overflow-hidden pb-[0.08em]">
                  <motion.span
                    className={`block ${i === 1 ? 'italic text-petrol-500' : ''}`}
                    initial={{ y: '105%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 1.1, ease, delay: 0.45 + i * 0.12 }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.8 }}
              className="mt-6 max-w-[34rem] text-[16px] leading-relaxed text-muted sm:text-[17px]"
            >
              {t(tx.hero.lead)}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.95 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button size="lg" onClick={() => book()}>
                {t(tx.hero.cta)}
              </Button>
              <Button size="lg" variant="ghost" className="text-ink" onClick={() => scrollToId('tratamentos')}>
                {t(tx.hero.cta2)}
              </Button>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.15 }}
              className="mt-10 grid max-w-[34rem] grid-cols-3 gap-3 border-t border-ink/10 pt-6 sm:gap-6"
            >
              <div>
                <dt className="sr-only">{t(tx.hero.years)}</dt>
                <dd className="font-display text-[1.75rem] font-light leading-none tracking-tight sm:text-5xl">
                  <Counter to={clinic.years} suffix="+" />
                </dd>
                <p className="mt-2 text-[12px] font-medium leading-snug text-muted sm:text-[13px]">{t(tx.hero.years)}</p>
              </div>
              <div>
                <dt className="sr-only">{t(tx.hero.patients)}</dt>
                <dd className="font-display text-[1.75rem] font-light leading-none tracking-tight sm:text-5xl">
                  <Counter to={clinic.patients} suffix="+" />
                </dd>
                <p className="mt-2 text-[12px] font-medium leading-snug text-muted sm:text-[13px]">{t(tx.hero.patients)}</p>
              </div>
              <div>
                <dt className="sr-only">{t(tx.hero.reviews)}</dt>
                <dd className="font-display text-[1.75rem] font-light leading-none tracking-tight sm:text-5xl">
                  <Counter to={clinic.rating} decimals={1} />
                </dd>
                <p className="mt-2 text-[12px] font-medium leading-snug text-muted sm:text-[13px]">
                  {clinic.reviewsCount} {t(tx.hero.reviews)}
                </p>
              </div>
            </motion.dl>
          </motion.div>

          {/* Imagem + cartões flutuantes */}
          <div className="relative min-h-[420px] sm:min-h-[520px] lg:min-h-0">
            <motion.div
              style={{ y: imgY, scale: imgScale }}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.6, ease, delay: 0.2 }}
              className="absolute inset-0 lg:-left-24"
            >
              <img
                src="/media/clinica/dentistas-em-consulta.webp"
                alt="Médicos dentistas da Dental House em consulta"
                className="h-full w-full object-cover object-[60%_40%] [mask-image:linear-gradient(to_bottom,black_75%,transparent)] lg:[mask-image:linear-gradient(to_right,transparent,black_22%)]"
                fetchPriority="high"
              />
            </motion.div>

            {/* selo Google */}
            <motion.a
              href={clinic.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: -16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease, delay: 1.3 }}
              className="glass absolute right-4 top-4 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-soft transition-transform hover:-translate-y-0.5 sm:right-8 sm:top-8"
            >
              <GoogleG className="h-7 w-7" />
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[17px] font-bold leading-none">5,0</span>
                  <Stars className="h-3.5 w-3.5" />
                </div>
                <p className="mt-1 text-[11.5px] font-medium text-muted">
                  {clinic.reviewsCount} {t(tx.hero.reviews)}
                </p>
              </div>
            </motion.a>

            {/* mini cartão de vídeo */}
            <motion.button
              onClick={() => scrollToId('destaque')}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 1.45 }}
              className="glass group absolute bottom-4 left-4 flex w-[230px] items-center gap-3 rounded-3xl p-2 pr-4 text-left shadow-lift sm:bottom-8 sm:left-8 sm:w-[270px] lg:left-0"
            >
              <span className="relative h-[86px] w-[64px] shrink-0 overflow-hidden rounded-2xl bg-petrol">
                <video
                  src="/media/videos/hero-loop.mp4"
                  poster="/media/videos/video-destaque-poster.webp"
                  muted
                  loop
                  playsInline
                  autoPlay={!reduce}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute inset-0 grid place-items-center bg-ink/20">
                  <span className="relative grid h-8 w-8 place-items-center rounded-full bg-white/90 text-petrol">
                    <span className="absolute inset-0 animate-pulseRing rounded-full bg-white/70" />
                    <PlayIcon className="relative h-3.5 w-3.5 translate-x-[1px]" />
                  </span>
                </span>
              </span>
              <span className="text-[13px] font-semibold leading-snug text-ink">{t(tx.hero.videoCard)}</span>
            </motion.button>

            {/* chips */}
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 1.6 } } }}
              className="absolute bottom-6 right-4 hidden max-w-[300px] flex-wrap justify-end gap-2 md:flex lg:bottom-8 lg:right-8"
            >
              {chips.map((id) => {
                const tr = treatments.find((x) => x.id === id)!;
                return (
                  <motion.li
                    key={id}
                    variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}
                  >
                    <button
                      onClick={() => book(id)}
                      className="rounded-full border border-white/50 bg-white/70 px-3.5 py-2 text-[12.5px] font-semibold text-ink backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-petrol hover:text-sand-50"
                    >
                      {t(tr.title)}
                    </button>
                  </motion.li>
                );
              })}
            </motion.ul>
          </div>
        </div>
      </div>
    </section>
  );
}
