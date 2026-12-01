import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { useEffect, useState } from 'react';
import { tx, useLang } from '../i18n';
import { Button, ease } from '../components/ui';
import { scrollToId, useBooking } from '../components/booking-store';

const links = [
  { id: 'sobre', key: 'about' },
  { id: 'tratamentos', key: 'treatments' },
  { id: 'resultados', key: 'results' },
  { id: 'equipa', key: 'team' },
  { id: 'contactos', key: 'contacts' },
] as const;

export function LangSwitch({ dark = false }: { dark?: boolean }) {
  const { lang, setLang } = useLang();
  return (
    <div
      className={`relative flex h-10 items-center rounded-full p-1 text-[12px] font-bold ${dark ? 'bg-white/10 text-sand-100' : 'bg-sand-100 text-ink'}`}
      role="group"
      aria-label="Idioma / Language"
    >
      {(['pt', 'en'] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className="relative z-10 h-8 w-9 rounded-full uppercase"
          aria-pressed={lang === l}
        >
          {lang === l && (
            <motion.span
              layoutId={`lang-pill-${dark}`}
              className={`absolute inset-0 -z-10 rounded-full ${dark ? 'bg-mint text-ink' : 'bg-white shadow-soft'}`}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          )}
          <span className={lang === l && dark ? 'text-ink' : ''}>{l}</span>
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const { t } = useLang();
  const { book } = useBooking();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('');

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 40));

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    setTimeout(() => scrollToId(id), open ? 250 : 0);
  };

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease, delay: 0.2 }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-5 sm:pt-4"
      >
        <nav
          className={`flex w-full max-w-[1320px] items-center justify-between rounded-full transition-all duration-500 ${
            scrolled
              ? 'glass py-2 pl-4 pr-2 shadow-soft sm:pl-6'
              : 'border border-transparent bg-transparent py-3 pl-3 pr-2 sm:pl-5'
          }`}
        >
          <button onClick={() => go('topo')} className="shrink-0" aria-label="Dental House — início">
            <img src="/media/marca/logo-dark.svg" alt="Dental House" className="h-8 w-auto sm:h-9" width={157} height={36} />
          </button>

          <ul className="hidden items-center gap-1 rounded-full bg-white/50 p-1 backdrop-blur lg:flex">
            {links.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => go(l.id)}
                  className="relative rounded-full px-4 py-2 text-[13.5px] font-semibold text-ink/75 transition-colors hover:text-ink"
                >
                  {active === l.id && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-0 rounded-full bg-petrol"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className={`relative ${active === l.id ? 'text-sand-50' : ''}`}>{t(tx.nav[l.key])}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <LangSwitch />
            </div>
            <Button size="sm" onClick={() => book()} className="hidden sm:inline-flex">
              {t(tx.nav.book)}
            </Button>
            <button
              onClick={() => setOpen((o) => !o)}
              className="grid h-11 w-11 place-items-center rounded-full bg-petrol text-sand-50 lg:hidden"
              aria-label="Menu"
              aria-expanded={open}
            >
              <span className="relative block h-3 w-5">
                <span
                  className={`absolute left-0 top-0 h-[2px] w-5 rounded bg-current transition-transform duration-300 ${open ? 'translate-y-[5px] rotate-45' : ''}`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-[2px] w-5 rounded bg-current transition-transform duration-300 ${open ? '-translate-y-[5px] -rotate-45' : ''}`}
                />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 bg-ink/95 backdrop-blur-xl lg:hidden"
            initial={{ clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.7, ease }}
          >
            <div className="flex h-full flex-col justify-between px-6 pb-10 pt-28">
              <ul className="space-y-2">
                {links.map((l, i) => (
                  <motion.li
                    key={l.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease }}
                  >
                    <button
                      onClick={() => go(l.id)}
                      className="font-display text-[2.6rem] font-light leading-tight text-sand-50"
                    >
                      {t(tx.nav[l.key])}
                    </button>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex items-center justify-between gap-3"
              >
                <LangSwitch dark />
                <Button variant="mint" onClick={() => { setOpen(false); setTimeout(() => book(), 250); }}>
                  {t(tx.nav.book)}
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
