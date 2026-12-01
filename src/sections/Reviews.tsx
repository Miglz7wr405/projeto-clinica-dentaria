import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react';
import { clinic, reviews } from '../data/clinic';
import { tx, useLang } from '../i18n';
import { Button, GoogleG, Reveal, Stars, ease } from '../components/ui';

export function Reviews() {
  const { t } = useLang();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = reviews.length;

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % n), 7000);
    return () => window.clearInterval(id);
  }, [paused, n, i]);

  const r = reviews[i];
  return (
    <section className="relative py-24 sm:py-32">
      <div className="wrap grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Reveal>
            <p className="eyebrow">{t(tx.reviews.label)}</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="h2 mt-5">{t(tx.reviews.title)}</h2>
          </Reveal>
          <Reveal delay={0.12} className="mt-10 border-t border-line pt-8">
            <div className="flex items-end gap-4">
              <span className="text-[4.5rem] font-light leading-[0.85] tracking-tightest">5,0</span>
              <div className="pb-1">
                <Stars size={15} />
                <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-muted">
                  <GoogleG className="h-3.5 w-3.5" /> {clinic.reviewsCount} {t(tx.hero.reviews)}
                </p>
              </div>
            </div>
            <Button href={clinic.mapLink} target="_blank" variant="outline" size="sm" className="mt-8">
              {t(tx.reviews.cta)}
            </Button>
          </Reveal>
        </div>

        <Reveal
          delay={0.1}
          className="flex flex-col justify-between lg:col-span-7 lg:col-start-6"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="min-h-[260px] sm:min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.6, ease }}
              >
                <blockquote className="text-[1.45rem] font-light leading-[1.45] tracking-[-0.02em] text-ink sm:text-[1.9rem]">
                  “{t(r.text)}”
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-stone-100 text-[15px] font-medium text-petrol">{r.name[0]}</span>
                  <span>
                    <span className="block text-[15px] font-medium">{r.name}</span>
                    <span className="mt-0.5 flex items-center gap-2 text-[13px] text-muted">
                      <Stars size={11} /> Google
                    </span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-12 flex items-center justify-between border-t border-line pt-6">
            <div className="flex items-center gap-2">
              {reviews.map((_, k) => (
                <button key={k} onClick={() => setI(k)} aria-label={`${k + 1}`} className="py-2">
                  <span className={`block h-[2px] transition-all duration-500 ${k === i ? 'w-10 bg-ink' : 'w-5 bg-ink/20 hover:bg-ink/40'}`} />
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              {[
                { d: -1, I: IconArrowLeft, l: 'Anterior' },
                { d: 1, I: IconArrowRight, l: 'Seguinte' },
              ].map(({ d, I, l }) => (
                <button
                  key={l}
                  onClick={() => setI((v) => (v + d + n) % n)}
                  aria-label={l}
                  className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 transition-colors hover:border-petrol hover:bg-petrol hover:text-white"
                >
                  <I size={17} stroke={1.5} />
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
