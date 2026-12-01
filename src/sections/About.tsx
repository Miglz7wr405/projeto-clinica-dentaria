import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import { clinic } from '../data/clinic';
import { tx, useLang } from '../i18n';
import { Counter, Reveal, SplitWords, Stars } from '../components/ui';

export function Marquee() {
  const { t } = useLang();
  const items = [...tx.marquee, ...tx.marquee];
  return (
    <div className="relative mt-6 overflow-hidden py-5" aria-hidden>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-sand-50 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-sand-50 to-transparent" />
      <div className="flex w-max animate-marquee items-center gap-10 hover:[animation-play-state:paused]">
        {[...items, ...items].map((m, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            <span className="font-display text-2xl font-light italic text-ink/70 sm:text-3xl">{t(m)}</span>
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-petrol-500" aria-hidden>
              <path fill="currentColor" d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}

export function About() {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y1 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [120, -40]);

  return (
    <section id="sobre" className="relative py-20 sm:py-28">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <Reveal>
            <span className="tag">{t(tx.about.tag)}</span>
          </Reveal>
          <SplitWords as="h2" text={t(tx.about.title)} className="h2 mt-6 text-ink" />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-xl text-[16.5px] leading-relaxed text-muted">{t(tx.about.p1)}</p>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-4 max-w-xl text-[16.5px] leading-relaxed text-muted">{t(tx.about.p2)}</p>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-10 grid grid-cols-3 divide-x divide-ink/10 rounded-3xl bg-white p-5 shadow-soft sm:p-7">
              <div className="pr-3 sm:pr-6">
                <p className="font-display text-[1.75rem] font-light tracking-tight sm:text-5xl">
                  <Counter to={clinic.years} suffix="+" />
                </p>
                <p className="mt-2 text-[12.5px] font-medium leading-snug text-muted">{t(tx.about.stat1)}</p>
              </div>
              <div className="px-3 sm:px-6">
                <p className="font-display text-[1.75rem] font-light tracking-tight sm:text-5xl">
                  <Counter to={clinic.patients} suffix="+" />
                </p>
                <p className="mt-2 text-[12.5px] font-medium leading-snug text-muted">{t(tx.about.stat2)}</p>
              </div>
              <div className="pl-3 sm:pl-6">
                <p className="font-display text-[1.75rem] font-light tracking-tight sm:text-5xl">
                  <Counter to={5} decimals={1} />
                </p>
                <div className="mt-2 flex flex-col gap-1">
                  <Stars className="h-3 w-3" />
                  <p className="text-[12.5px] font-medium leading-snug text-muted">{t(tx.about.stat3)}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div ref={ref} className="relative mx-auto h-[480px] w-full max-w-[520px] sm:h-[600px]">
          <div className="absolute inset-x-6 bottom-0 top-16 rounded-5xl bg-petrol" />
          <div className="pointer-events-none absolute inset-x-6 bottom-0 top-16 overflow-hidden rounded-5xl">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-mint/30 blur-3xl" />
            <p className="absolute bottom-6 left-8 font-display text-[7rem] font-light italic leading-none text-white/[0.07] sm:text-[9rem]">
              2000
            </p>
          </div>

          <motion.figure style={{ y: y1 }} className="absolute bottom-10 left-0 w-[48%]">
            <div className="relative overflow-hidden rounded-4xl bg-sand-100 shadow-lift">
              <img
                src="/media/equipa/paula-clemente.webp"
                alt="Dra. Paula Clemente"
                loading="lazy"
                className="aspect-[3/4.4] w-full object-cover object-top transition-transform duration-[1.2s] hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent p-4 pt-12 text-sand-50">
                <p className="font-display text-[1.05rem] leading-tight sm:text-lg">Dra. Paula Clemente</p>
                <p className="text-[11.5px] font-medium text-sand-200/85">{t({ pt: 'Cofundadora', en: 'Co-founder' })}</p>
              </figcaption>
            </div>

          </motion.figure>

          <motion.figure style={{ y: y2 }} className="absolute right-0 top-0 w-[48%]">
            <div className="relative overflow-hidden rounded-4xl bg-sand-100 shadow-lift">
              <img
                src="/media/equipa/rodrigo-gouveia.webp"
                alt="Dr. Rodrigo Gouveia"
                loading="lazy"
                className="aspect-[3/4.4] w-full object-cover object-top transition-transform duration-[1.2s] hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent p-4 pt-12 text-sand-50">
                <p className="font-display text-[1.05rem] leading-tight sm:text-lg">Dr. Rodrigo Gouveia</p>
                <p className="text-[11.5px] font-medium text-sand-200/85">{t({ pt: 'Cofundador', en: 'Co-founder' })}</p>
              </figcaption>
            </div>

          </motion.figure>
        </div>
      </div>
    </section>
  );
}
