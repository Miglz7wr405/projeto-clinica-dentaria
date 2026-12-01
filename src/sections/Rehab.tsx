import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { tx, useLang } from '../i18n';
import { Reveal, ease } from '../components/ui';
import { useBooking } from '../components/booking-store';

function ImplantArt() {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 320 420" className="h-full w-full overflow-visible" aria-hidden>
      <defs>
        <linearGradient id="crown" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset=".55" stopColor="#F3EEE6" />
          <stop offset="1" stopColor="#D9CDBA" />
        </linearGradient>
        <linearGradient id="metal" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7E8B88" />
          <stop offset=".35" stopColor="#E9F0EE" />
          <stop offset=".6" stopColor="#A9B6B3" />
          <stop offset="1" stopColor="#5E6B68" />
        </linearGradient>
        <linearGradient id="gum" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E9A3A0" stopOpacity=".85" />
          <stop offset="1" stopColor="#C97C7B" stopOpacity=".55" />
        </linearGradient>
        <linearGradient id="bone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A9E0CB" stopOpacity=".35" />
          <stop offset="1" stopColor="#A9E0CB" stopOpacity=".05" />
        </linearGradient>
        <radialGradient id="glow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#A9E0CB" stopOpacity=".9" />
          <stop offset="1" stopColor="#A9E0CB" stopOpacity="0" />
        </radialGradient>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#0B2524" floodOpacity=".22" />
        </filter>
      </defs>

      <ellipse cx="160" cy="250" rx="150" ry="150" fill="url(#glow)" />

      {/* osso + gengiva (bloco translúcido) */}
      <g filter="url(#soft)">
        <rect x="40" y="200" width="240" height="190" rx="46" fill="url(#bone)" stroke="#ffffff" strokeOpacity=".7" />
        <path d="M40 232c30-26 70-34 120-34s90 8 120 34v-6c0-16-10-28-26-28H66c-16 0-26 12-26 28z" fill="url(#gum)" />
        <rect x="40" y="200" width="240" height="190" rx="46" fill="none" stroke="#123E3C" strokeOpacity=".08" />
      </g>

      {/* implante (parafuso) */}
      <motion.g
        initial={reduce ? false : { y: 40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease, delay: 0.3 }}
      >
        <path d="M134 206h52l-6 150c-1 14-9 24-20 24s-19-10-20-24z" fill="url(#metal)" />
        {Array.from({ length: 9 }).map((_, i) => {
          const y = 222 + i * 16;
          const w = 30 - i * 1.4;
          return (
            <path
              key={i}
              d={`M${160 - w} ${y}l${w * 2} 8`}
              stroke="#4E5B58"
              strokeOpacity=".55"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          );
        })}
        <rect x="142" y="178" width="36" height="34" rx="6" fill="url(#metal)" />
      </motion.g>

      {/* coroa */}
      <motion.g
        initial={reduce ? false : { y: -60, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease, delay: 0.7 }}
      >
        <motion.g
          animate={reduce ? undefined : { y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          filter="url(#soft)"
        >
          <path
            d="M104 98c0-34 22-52 56-52s56 18 56 52c0 26-8 46-14 66-4 12-12 18-24 18h-36c-12 0-20-6-24-18-6-20-14-40-14-66z"
            fill="url(#crown)"
            stroke="#fff"
          />
          <path d="M124 70c10-10 22-12 36-12" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".9" />
        </motion.g>
      </motion.g>
    </svg>
  );
}

export function Rehab() {
  const { t } = useLang();
  const { book } = useBooking();
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const rot = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-25, 25]);

  const ids = ['implantes', 'dentes-1-dia', 'filosofia-4dh', 'cirurgia'];
  // posições à volta (desktop)
  const pos = [
    'lg:left-0 lg:top-[12%] lg:text-left',
    'lg:right-0 lg:top-[4%] lg:text-left',
    'lg:right-0 lg:bottom-[14%] lg:text-left',
    'lg:left-[6%] lg:bottom-[2%] lg:text-left',
  ];

  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="container-x">
        <div className="max-w-2xl">
          <Reveal>
            <span className="tag">{t(tx.rehab.tag)}</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="h2 mt-6">
              {t(tx.rehab.title1)} <span className="italic text-petrol-500">{t(tx.rehab.titleAccent)}</span>
              {t(tx.rehab.title2)}
            </h2>
          </Reveal>
        </div>

        <div ref={ref} className="relative mt-10 lg:mt-0 lg:h-[640px]">
          {/* anéis */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 lg:block">
          <motion.div style={{ rotate: rot }} className="absolute inset-0">
            {[1, 0.78, 0.56].map((s, i) => (
              <div
                key={i}
                className="absolute inset-0 m-auto rounded-full border border-petrol/10"
                style={{ width: `${s * 100}%`, height: `${s * 100}%` }}
              >
                <span
                  className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-petrol-500/60"
                  style={{ transform: `rotate(${i * 70}deg)` }}
                />
              </div>
            ))}
          </motion.div>
          </div>

          <div className="relative mx-auto h-[360px] w-[280px] sm:h-[420px] sm:w-[320px] lg:absolute lg:left-1/2 lg:top-1/2 lg:h-[460px] lg:w-[350px] lg:-translate-x-1/2 lg:-translate-y-1/2">
            <ImplantArt />
          </div>

          <ol className="relative mt-8 grid gap-4 sm:grid-cols-2 lg:static lg:mt-0 lg:block">
            {tx.rehab.items.map((it, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.8, ease, delay: 0.2 + i * 0.15 }}
                className={`rounded-3xl bg-white p-6 shadow-soft lg:absolute lg:w-[290px] lg:bg-white/70 lg:backdrop-blur ${pos[i]}`}
              >
                <div className="flex items-center gap-3">
                  <span className="relative grid h-3 w-3 place-items-center">
                    <span className="absolute h-3 w-3 animate-pulseRing rounded-full bg-petrol-500/50" />
                    <span className="h-2 w-2 rounded-full bg-petrol" />
                  </span>
                  <h3 className="font-sans text-[16px] font-bold tracking-tight">{t(it.t)}</h3>
                </div>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{t(it.d)}</p>
                <button
                  onClick={() => book(ids[i])}
                  className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-petrol-500 transition-all hover:gap-2.5"
                >
                  {t(tx.treatments.book)} <span aria-hidden>→</span>
                </button>
              </motion.li>
            ))}
          </ol>
        </div>

        <Reveal className="mt-10 lg:mt-4">
          <p className="mx-auto max-w-xl text-center text-[14px] text-muted">{t(tx.rehab.note)}</p>
        </Reveal>
      </div>
    </section>
  );
}
