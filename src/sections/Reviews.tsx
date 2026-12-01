import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { clinic, reviews, tips } from '../data/clinic';
import { tx, useLang } from '../i18n';
import { ArrowUpRight, Button, ChevronLeft, ChevronRight, GoogleG, InstagramIcon, Reveal, SplitWords, Stars, ease } from '../components/ui';

export function Reviews() {
  const { t } = useLang();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = reviews.length;

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((v) => (v + 1) % n), 6500);
    return () => clearInterval(id);
  }, [paused, n]);

  const r = reviews[i];
  return (
    <section className="relative py-20 sm:py-28">
      <div className="container-x">
        <div className="max-w-3xl">
          <Reveal>
            <span className="tag">{t(tx.reviews.tag)}</span>
          </Reveal>
          <SplitWords as="h2" text={t(tx.reviews.title)} className="h2 mt-6" />
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-[360px_1fr]">
          <Reveal className="flex flex-col justify-between rounded-4xl bg-petrol p-8 text-sand-50 shadow-lift">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-white">
                <GoogleG className="h-6 w-6" />
              </span>
              <span className="text-[14px] font-semibold text-sand-100/80">Google Reviews</span>
            </div>
            <div className="mt-10">
              <p className="font-display text-[6rem] font-light leading-none">5,0</p>
              <Stars className="mt-2 h-6 w-6" />
              <p className="mt-3 text-[15px] text-sand-100/75">
                {clinic.reviewsCount} {t(tx.hero.reviews)}
              </p>
            </div>
            <ul className="mt-8 flex flex-wrap gap-2">
              {tx.reviews.highlights.map((h) => (
                <li key={h.pt} className="rounded-full bg-white/10 px-3 py-1.5 text-[12.5px] font-medium">
                  {t(h)}
                </li>
              ))}
            </ul>
            <Button href={clinic.mapLink} target="_blank" variant="mint" className="mt-8 w-full">
              {t(tx.reviews.cta)}
            </Button>
          </Reveal>

          <Reveal
            delay={0.1}
            className="relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-4xl bg-white p-8 shadow-soft sm:p-12"
          >
            <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className="contents">
              <span className="pointer-events-none absolute -right-4 -top-16 font-display text-[16rem] leading-none text-sand-200/60" aria-hidden>
                “
              </span>
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={i}
                  initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -14, filter: 'blur(6px)' }}
                  transition={{ duration: 0.6, ease }}
                  className="relative"
                >
                  <Stars className="h-4 w-4" />
                  <p className="mt-6 font-display text-[1.5rem] font-light leading-snug text-ink sm:text-[2rem]">“{t(r.text)}”</p>
                  <footer className="mt-8 flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-sand-100 font-display text-lg text-petrol">{r.name[0]}</span>
                    <span>
                      <span className="block text-[15px] font-bold">{r.name}</span>
                      <span className="flex items-center gap-1.5 text-[12.5px] text-muted">
                        <GoogleG className="h-3.5 w-3.5" /> Google
                      </span>
                    </span>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>

              <div className="relative mt-10 flex items-center justify-between">
                <div className="flex gap-1.5">
                  {reviews.map((_, k) => (
                    <button
                      key={k}
                      onClick={() => setI(k)}
                      className="relative h-1.5 w-10 overflow-hidden rounded-full bg-ink/10"
                      aria-label={`Avaliação ${k + 1}`}
                    >
                      {k === i && (
                        <motion.span
                          key={`${i}-${paused}`}
                          className="absolute inset-y-0 left-0 rounded-full bg-petrol"
                          initial={{ width: '0%' }}
                          animate={{ width: paused ? '100%' : '100%' }}
                          transition={{ duration: paused ? 0 : 6.5, ease: 'linear' }}
                        />
                      )}
                      {k < i && <span className="absolute inset-0 rounded-full bg-petrol/40" />}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setI((v) => (v - 1 + n) % n)}
                    className="grid h-11 w-11 place-items-center rounded-full border border-ink/10 transition hover:bg-sand-100"
                    aria-label="Anterior"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setI((v) => (v + 1) % n)}
                    className="grid h-11 w-11 place-items-center rounded-full bg-petrol text-sand-50 transition hover:bg-petrol-600"
                    aria-label="Seguinte"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Tips() {
  const { t } = useLang();
  return (
    <section className="relative pb-20 sm:pb-28">
      <div className="container-x flex flex-wrap items-end justify-between gap-6">
        <div>
          <Reveal>
            <span className="tag">{t(tx.tips.tag)}</span>
          </Reveal>
          <SplitWords as="h2" text={t(tx.tips.title)} className="h2 mt-6 max-w-xl" />
        </div>
        <Reveal delay={0.1}>
          <Button href={clinic.instagram} target="_blank" variant="light">
            <span className="inline-flex items-center gap-2">
              <InstagramIcon className="h-4 w-4" /> {clinic.instagramHandle}
            </span>
          </Button>
        </Reveal>
      </div>

      <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:px-6 lg:px-[max(2.5rem,calc((100vw-1320px)/2+2.5rem))]">
        {tips.map((tp, k) => (
          <motion.a
            key={tp.img}
            href={clinic.instagram}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-5%' }}
            transition={{ duration: 0.8, ease, delay: k * 0.06 }}
            className="group relative w-[72vw] max-w-[320px] shrink-0 snap-start overflow-hidden rounded-3xl bg-white shadow-soft"
          >
            <img
              src={tp.img}
              alt={t(tp.title)}
              loading="lazy"
              className="aspect-square w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
            />
            <div className="flex items-center justify-between gap-3 p-5">
              <p className="text-[14.5px] font-semibold leading-snug">{t(tp.title)}</p>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sand-100 transition-all duration-500 group-hover:rotate-45 group-hover:bg-petrol group-hover:text-sand-50">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
