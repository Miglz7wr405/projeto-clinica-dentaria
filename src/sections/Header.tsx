import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { useEffect, useState } from 'react';
import { tx, useLang } from '../i18n';
import { Button, Logo, ease } from '../components/ui';
import { scrollToId, useBooking } from '../components/booking-store';
import { clinic } from '../data/clinic';

const links = [
  { id: 'clinica', key: 'clinic' },
  { id: 'tratamentos', key: 'treatments' },
  { id: 'resultados', key: 'results' },
  { id: 'equipa', key: 'team' },
  { id: 'contactos', key: 'contacts' },
] as const;

function LangSwitch({ light }: { light: boolean }) {
  const { lang, setLang } = useLang();
  return (
    <div className={`flex items-center text-[13px] font-medium ${light ? 'text-white' : 'text-ink'}`} role="group" aria-label="Idioma">
      {(['pt', 'en'] as const).map((l, i) => (
        <span key={l} className="flex items-center">
          {i > 0 && <span className="mx-1.5 opacity-30">/</span>}
          <button
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            className={`uppercase transition-opacity ${lang === l ? 'opacity-100' : 'opacity-45 hover:opacity-80'}`}
          >
            {l}
          </button>
        </span>
      ))}
    </div>
  );
}

export function Header() {
  const { t } = useLang();
  const { book } = useBooking();
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(v > window.innerHeight * 0.75);
    setHidden(v > prev && v > window.innerHeight);
  });

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    window.setTimeout(() => scrollToId(id), open ? 300 : 0);
  };
  const light = !solid && !open;

  return (
    <>
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: hidden && !open ? -100 : 0 }}
        transition={{ duration: 0.6, ease }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          solid && !open ? 'border-b border-line bg-paper/90 backdrop-blur-xl' : 'border-b border-transparent'
        }`}
      >
        <nav className="wrap flex h-[76px] items-center justify-between gap-6 sm:h-[84px]">
          <button onClick={() => go('topo')} className="shrink-0" aria-label="Dental House — início">
            <Logo white={light} className="h-8 sm:h-9" />
          </button>

          <ul className="hidden items-center gap-9 lg:flex">
            {links.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => go(l.id)}
                  className={`group relative py-2 text-[14px] font-medium transition-colors ${light ? 'text-white/85 hover:text-white' : 'text-ink/70 hover:text-ink'}`}
                >
                  {t(tx.nav[l.key])}
                  <span className="absolute inset-x-0 bottom-0.5 h-px origin-left scale-x-0 bg-current transition-transform duration-500 ease-premium group-hover:scale-x-100" />
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-5">
            <div className="hidden sm:block">
              <LangSwitch light={light} />
            </div>
            <Button size="sm" variant={light ? 'light' : 'primary'} onClick={() => book()} className="hidden sm:inline-flex" arrow={false}>
              {t(tx.nav.book)}
            </Button>
            <button
              onClick={() => setOpen((o) => !o)}
              className={`relative grid h-10 w-10 place-items-center lg:hidden ${light ? 'text-white' : 'text-ink'}`}
              aria-label="Menu"
              aria-expanded={open}
            >
              <span className={`absolute h-px w-6 bg-current transition-transform duration-500 ease-premium ${open ? 'rotate-45' : '-translate-y-[4px]'}`} />
              <span className={`absolute h-px w-6 bg-current transition-transform duration-500 ease-premium ${open ? '-rotate-45' : 'translate-y-[4px]'}`} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 bg-paper lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="wrap flex h-full flex-col pb-10 pt-28">
              <ul className="border-t border-line">
                {links.map((l, i) => (
                  <motion.li
                    key={l.id}
                    className="border-b border-line"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.05, duration: 0.6, ease }}
                  >
                    <button onClick={() => go(l.id)} className="flex w-full items-center justify-between py-5 text-[1.9rem] font-light tracking-tighter2">
                      {t(tx.nav[l.key])}
                      <span className="text-[13px] text-muted tabular-nums">0{i + 1}</span>
                    </button>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto space-y-6">
                <div className="flex items-center justify-between text-[14px] text-muted">
                  <a href={clinic.phoneHref}>{clinic.phone}</a>
                  <LangSwitch light={false} />
                </div>
                <Button className="w-full" size="lg" onClick={() => { setOpen(false); window.setTimeout(() => book(), 300); }}>
                  {t(tx.nav.book)}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
