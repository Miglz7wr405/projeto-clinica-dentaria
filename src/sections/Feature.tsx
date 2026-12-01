import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { IconCheck } from '@tabler/icons-react';
import { tx, useLang } from '../i18n';
import { Button, PhotoReveal, Reveal, ease } from '../components/ui';
import { useBooking } from '../components/booking-store';
import { VideoCard, videos } from '../components/Video';

export function Feature() {
  const { t } = useLang();
  const { book } = useBooking();
  return (
    <section id="destaque" className="relative overflow-hidden bg-petrol py-24 text-white sm:py-32">
      <div className="wrap grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 1.2, ease }}
          className="lg:col-span-5"
        >
          <VideoCard video={videos.gbt} className="aspect-[4/5] w-full rounded-3xl" />
        </motion.div>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <p className="eyebrow !text-white/60">{t(tx.feature.label)}</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="h2 mt-5">{t(tx.feature.title)}</h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-xl text-[16.5px] leading-[1.7] text-white/70">{t(tx.feature.text)}</p>
          </Reveal>
          <ul className="mt-10 border-t border-white/15">
            {tx.feature.points.map((p, i) => (
              <Reveal key={i} delay={0.15 + i * 0.06}>
                <li className="flex items-center gap-4 border-b border-white/15 py-4 text-[15.5px]">
                  <IconCheck size={18} stroke={1.6} className="text-white/60" />
                  {t(p)}
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.35} className="mt-10">
            <Button variant="light" size="lg" onClick={() => book('gbt')}>
              {t(tx.treatments.book)}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Technology() {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const rot = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-30, 30]);
  const pos = [
    'lg:left-0 lg:top-[6%]',
    'lg:right-0 lg:top-[6%]',
    'lg:left-0 lg:bottom-[6%]',
    'lg:right-0 lg:bottom-[6%]',
  ];

  return (
    <section className="relative py-24 sm:py-32">
      <div className="wrap">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="eyebrow justify-center">{t(tx.tech.label)}</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="h2 mt-5">{t(tx.tech.title)}</h2>
          </Reveal>
        </div>

        <div ref={ref} className="relative mt-14 lg:mt-10 lg:h-[620px]">
          <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 lg:block">
            <motion.div style={{ rotate: rot }} className="absolute inset-0">
              {[1, 0.8].map((s, i) => (
                <div
                  key={i}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/10"
                  style={{ width: `${s * 100}%`, height: `${s * 100}%` }}
                >
                  <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-petrol" />
                  <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-ink/25" />
                </div>
              ))}
            </motion.div>
          </div>

          <div className="relative mx-auto aspect-square w-[78vw] max-w-[400px] lg:absolute lg:left-1/2 lg:top-1/2 lg:w-[400px] lg:-translate-x-1/2 lg:-translate-y-1/2">
            <PhotoReveal
              src="/media/galeria/123-2J9A3315.webp"
              alt="Tomografia 3D (CBCT) na Dental House"
              className="h-full w-full rounded-full shadow-float"
              imgClassName="object-[30%_center]"
            />
          </div>

          <ol className="relative mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:static lg:mt-0 lg:block lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-transparent">
            {tx.tech.items.map((it, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.9, ease, delay: 0.15 + i * 0.1 }}
                className={`bg-paper p-6 lg:absolute lg:w-[300px] lg:p-0 ${pos[i]} ${i % 2 ? 'lg:text-right' : ''}`}
              >
                <span className="text-[12px] font-medium tabular-nums text-petrol">0{i + 1}</span>
                <h3 className="mt-2 text-[19px] font-normal tracking-[-0.015em]">{t(it.t)}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{t(it.d)}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
