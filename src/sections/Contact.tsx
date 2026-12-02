import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { useEffect, useState } from 'react';
import { IconArrowUpRight, IconBrandFacebook, IconBrandInstagram, IconBrandWhatsapp } from '@tabler/icons-react';
import { clinic } from '../data/clinic';
import { tx, useLang } from '../i18n';
import { Button, Logo, Reveal, ease } from '../components/ui';
import { scrollToId, useBooking } from '../components/booking-store';

function useOpenNow() {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Lisbon' }));
    const m = now.getHours() * 60 + now.getMinutes();
    const d = now.getDay();
    const blocks = d === 0 || d === 6 ? [] : [[540, 780], [840, d === 4 ? 1080 : 1140]];
    setOpen(blocks.some(([a, b]) => m >= a && m < b));
  }, []);
  return open;
}

export function Contact() {
  const { t } = useLang();
  const open = useOpenNow();
  const row = 'grid gap-2 border-b border-line py-6 sm:grid-cols-[150px_1fr]';
  const k = 'text-[12px] uppercase tracking-[0.14em] text-muted pt-1';
  return (
    <section id="contactos" className="relative py-24 sm:py-32">
      <div className="wrap grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow">{t(tx.contact.label)}</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="h2 mt-5">{t(tx.contact.title)}</h2>
          </Reveal>

          <Reveal delay={0.12} className="mt-12 border-t border-line">
            <div className={row}>
              <p className={k}>{t(tx.contact.address)}</p>
              <div className="text-[15.5px] leading-relaxed">
                {clinic.address.line1}
                <br />
                {clinic.address.line2}
                <br />
                {clinic.address.line3}
                <a
                  href={clinic.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex w-fit items-center gap-1 text-[14px] text-petrol underline-offset-4 hover:underline"
                >
                  {t(tx.contact.directions)} <IconArrowUpRight size={15} stroke={1.6} />
                </a>
              </div>
            </div>
            <div className={row}>
              <p className={k}>{t(tx.contact.phones)}</p>
              <div className="space-y-2 text-[15.5px]">
                <a href={clinic.phoneHref} className="block hover:text-petrol">
                  {clinic.phone}
                  <span className="block text-[12px] text-muted">{t(tx.contact.landline)}</span>
                </a>
                <div>
                  {clinic.mobiles.map((m) => (
                    <a key={m.href} href={m.href} className="flex items-center gap-2 hover:text-petrol">
                      {m.label}
                      {m.href.endsWith(clinic.whatsapp.slice(3)) && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#25D366]/12 px-2 py-0.5 text-[11.5px] text-[#128C4A]">
                          <IconBrandWhatsapp size={13} stroke={1.8} /> WhatsApp
                        </span>
                      )}
                    </a>
                  ))}
                  <span className="block text-[12px] text-muted">{t(tx.contact.mobile)}</span>
                </div>
                <a href={`mailto:${clinic.email}`} className="block pt-1 text-petrol hover:underline">
                  {clinic.email}
                </a>
              </div>
            </div>
            <div className={row}>
              <p className={k}>{t(tx.contact.hours)}</p>
              <div className="text-[15.5px]">
                {open !== null && (
                  <p className={`mb-3 flex items-center gap-2 text-[13px] ${open ? 'text-petrol' : 'text-muted'}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${open ? 'bg-petrol' : 'bg-muted/50'}`} />
                    {open ? t(tx.contact.openNow) : t(tx.contact.closedNow)}
                  </p>
                )}
                <dl className="space-y-1.5">
                  <div className="flex justify-between gap-4">
                    <dt>{t(tx.contact.weekdays)}</dt>
                    <dd className="tabular-nums text-muted">9h–13h · 14h–19h</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt>{t(tx.contact.thursday)}</dt>
                    <dd className="tabular-nums text-muted">9h–13h · 14h–18h</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt>{t(tx.contact.weekend)}</dt>
                    <dd className="text-muted">{t(tx.contact.closed)}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="relative min-h-[440px] overflow-hidden rounded-3xl bg-stone-100 lg:col-span-7 lg:min-h-0">
          <img src="/media/galeria/153-2J9A3388.webp" alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
          <iframe
            title="Mapa — Dental House, Coimbra"
            src={clinic.mapEmbed}
            className="absolute inset-0 h-full w-full grayscale-[60%]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useLang();
  const { book } = useBooking();
  const nav = [
    { id: 'clinica', l: tx.nav.clinic },
    { id: 'tratamentos', l: tx.nav.treatments },
    { id: 'resultados', l: tx.nav.results },
    { id: 'equipa', l: tx.nav.team },
    { id: 'marcacao', l: tx.nav.book },
  ];
  return (
    <footer className="relative overflow-hidden bg-petrol-700 text-white">
      <div className="wrap pb-28 pt-20 sm:pb-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo white className="h-10" />
            <p className="mt-8 max-w-sm text-[1.6rem] font-light leading-snug tracking-tighter2">{t(tx.footer.tagline)}</p>
            <Button variant="light" className="mt-8" onClick={() => book()}>
              {t(tx.nav.book)}
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="text-[12px] uppercase tracking-[0.14em] text-white/45">{t(tx.contact.label)}</p>
              <ul className="mt-5 space-y-2.5 text-[14.5px] text-white/80">
                <li>
                  <a href={clinic.phoneHref} className="hover:text-white">
                    {clinic.phone}
                  </a>
                </li>
                {clinic.mobiles.map((m) => (
                  <li key={m.href}>
                    <a href={m.href} className="hover:text-white">
                      {m.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${clinic.email}`} className="hover:text-white">
                    {clinic.email}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-[12px] uppercase tracking-[0.14em] text-white/45">Menu</p>
              <ul className="mt-5 space-y-2.5 text-[14.5px] text-white/80">
                {nav.map((n) => (
                  <li key={n.id}>
                    <button onClick={() => scrollToId(n.id)} className="hover:text-white">
                      {t(n.l)}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-[12px] uppercase tracking-[0.14em] text-white/45">{t(tx.contact.address)}</p>
              <p className="mt-5 text-[14.5px] leading-relaxed text-white/80">
                {clinic.address.line1}
                <br />
                {clinic.address.line2}
                <br />
                {clinic.address.line3}
              </p>
              <div className="mt-6 flex gap-2">
                {[
                  { href: clinic.instagram, I: IconBrandInstagram, l: 'Instagram' },
                  { href: clinic.facebook, I: IconBrandFacebook, l: 'Facebook' },
                ].map(({ href, I, l }) => (
                  <a
                    key={l}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={l}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition-colors hover:bg-white hover:text-ink"
                  >
                    <I size={18} stroke={1.5} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/15 pt-6 text-[12.5px] text-white/50 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {new Date().getFullYear()} {clinic.legalName}. {t(tx.footer.rights)}
          </p>
          <p className="flex flex-wrap gap-x-5 gap-y-1">
            <span>NIPC {clinic.nipc}</span>
            <span>ERS {clinic.ers}</span>
            <span>
              {t(tx.footer.license)} {clinic.license}
            </span>
            <a href="https://www.livroreclamacoes.pt/" target="_blank" rel="noopener noreferrer" className="hover:text-white">
              {t(tx.footer.complaints)}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export function FloatingActions() {
  const { t } = useLang();
  const { book } = useBooking();
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  const [nearBooking, setNearBooking] = useState(false);
  useMotionValueEvent(scrollY, 'change', (v) => setShow(v > window.innerHeight * 0.8));

  useEffect(() => {
    const el = document.getElementById('marcacao');
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => setNearBooking(e.isIntersecting), { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const wa = `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(
    t({ pt: 'Olá Dental House! Gostaria de mais informações.', en: 'Hello Dental House! I would like more information.' }),
  )}`;

  return (
    <>
      <AnimatePresence>
        {show && (
          <motion.a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t(tx.wa)}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.4, ease }}
            className="group fixed bottom-[88px] right-4 z-40 flex items-center sm:bottom-8 sm:right-8"
          >
            <span className="pointer-events-none mr-3 hidden translate-x-2 whitespace-nowrap rounded-full bg-white px-4 py-2 text-[13px] text-ink opacity-0 shadow-card transition-all duration-500 ease-premium group-hover:translate-x-0 group-hover:opacity-100 sm:block">
              {t(tx.wa)}
            </span>
            <span className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-float transition-transform duration-500 ease-premium group-hover:scale-105">
              <IconBrandWhatsapp size={27} stroke={1.6} />
            </span>
          </motion.a>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {show && !nearBooking && (
          <motion.div
            initial={{ y: 90 }}
            animate={{ y: 0 }}
            exit={{ y: 90 }}
            transition={{ duration: 0.5, ease }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 px-4 py-3 backdrop-blur-xl sm:hidden"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-[13px] leading-tight text-muted">{t(tx.mobileBar)}</span>
              <Button size="sm" onClick={() => book()}>
                {t(tx.nav.book)}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
