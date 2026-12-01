import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { useEffect, useState } from 'react';
import { clinic } from '../data/clinic';
import { tx, useLang } from '../i18n';
import {
  Button,
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  PhoneIcon,
  PinIcon,
  Reveal,
  SplitWords,
  WhatsappIcon,
  ease,
} from '../components/ui';
import { scrollToId, useBooking } from '../components/booking-store';

function OpenNow() {
  const { lang } = useLang();
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    // hora de Lisboa
    const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Lisbon' }));
    const m = now.getHours() * 60 + now.getMinutes();
    const day = now.getDay();
    const blocks = day === 0 || day === 6 ? [] : [[540, 780], [840, day === 4 ? 1080 : 1140]];
    setOpen(blocks.some(([a, b]) => m >= a && m < b));
  }, []);
  if (open === null) return null;
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[12px] font-bold ${open ? 'bg-mint/30 text-petrol' : 'bg-ink/5 text-muted'}`}>
      <span className={`h-2 w-2 rounded-full ${open ? 'animate-pulse bg-petrol-500' : 'bg-muted/50'}`} />
      {open ? (lang === 'pt' ? 'Aberto agora' : 'Open now') : lang === 'pt' ? 'Fechado agora' : 'Closed now'}
    </span>
  );
}

export function Contact() {
  const { t } = useLang();
  return (
    <section id="contactos" className="relative py-20 sm:py-28">
      <div className="container-x">
        <div className="max-w-2xl">
          <Reveal>
            <span className="tag">{t(tx.contact.tag)}</span>
          </Reveal>
          <SplitWords as="h2" text={t(tx.contact.title)} className="h2 mt-6" />
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1.25fr]">
          <div className="grid gap-5">
            <Reveal className="card p-7">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-sand-100 text-petrol">
                  <PinIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-muted">{t(tx.contact.address)}</p>
                  <p className="mt-1.5 text-[15.5px] font-semibold leading-relaxed">
                    {clinic.address.line1}
                    <br />
                    {clinic.address.line2}
                    <br />
                    {clinic.address.line3}
                  </p>
                  <a
                    href={clinic.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-petrol-500 transition-all hover:gap-2.5"
                  >
                    {t(tx.contact.directions)} →
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="card p-7">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-sand-100 text-petrol">
                  <PhoneIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-muted">{t(tx.contact.phones)}</p>
                  <a href={clinic.phoneHref} className="mt-1.5 block text-[16px] font-semibold hover:text-petrol-500">
                    {clinic.phone}
                  </a>
                  <p className="text-[11.5px] text-muted">{t(tx.contact.landline)}</p>
                  {clinic.mobiles.map((m) => (
                    <a key={m.href} href={m.href} className="mt-2 block text-[16px] font-semibold hover:text-petrol-500">
                      {m.label}
                    </a>
                  ))}
                  <p className="text-[11.5px] text-muted">{t(tx.contact.mobile)}</p>
                  <a href={`mailto:${clinic.email}`} className="mt-3 block truncate text-[15px] font-semibold text-petrol-500 hover:underline">
                    {clinic.email}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.16} className="card p-7">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-sand-100 text-petrol">
                  <ClockIcon className="h-5 w-5" />
                </span>
                <div className="w-full">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-muted">{t(tx.contact.hours)}</p>
                    <OpenNow />
                  </div>
                  <dl className="mt-3 space-y-2 text-[14.5px]">
                    <div className="flex justify-between gap-4">
                      <dt>{t(tx.contact.weekdays)}</dt>
                      <dd className="text-right font-semibold tabular-nums">9h–13h · 14h–19h</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt>{t(tx.contact.thursday)}</dt>
                      <dd className="text-right font-semibold tabular-nums">9h–13h · 14h–18h</dd>
                    </div>
                    <div className="flex justify-between gap-4 text-muted">
                      <dt>{t(tx.contact.weekend)}</dt>
                      <dd className="font-semibold">{t(tx.contact.closed)}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="relative min-h-[420px] overflow-hidden rounded-4xl bg-sand-100 shadow-soft">
            <iframe
              title="Mapa — Dental House Coimbra"
              src={clinic.mapEmbed}
              className="absolute inset-0 h-full w-full grayscale-[35%] contrast-[1.05]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="glass absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-3xl p-3 pl-5 shadow-soft sm:left-auto sm:w-[340px]">
              <img src="/media/marca/logo-dark.svg" alt="Dental House" className="h-7" />
              <Button href={clinic.mapLink} target="_blank" size="sm">
                {t(tx.contact.directions)}
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useLang();
  const { book } = useBooking();
  return (
    <footer className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="noise relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] bg-petrol text-sand-50 sm:rounded-5xl">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-mint/20 blur-[120px]" />
        <div className="container-x relative pb-24 pt-16 sm:pb-10">
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <img src="/media/marca/logo-light.svg" alt="Dental House" className="h-10" />
              <p className="mt-6 max-w-sm font-display text-3xl font-light leading-tight">
                {t({ pt: 'A casa do seu sorriso, em Coimbra.', en: 'The home of your smile, in Coimbra.' })}
              </p>
              <Button variant="mint" className="mt-8" onClick={() => book()}>
                {t(tx.nav.book)}
              </Button>
            </div>
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-sand-100/50">{t(tx.contact.tag)}</p>
              <ul className="mt-4 space-y-2 text-[14.5px] text-sand-100/85">
                <li>
                  <a href={clinic.phoneHref} className="hover:text-mint">
                    {clinic.phone}
                  </a>
                </li>
                {clinic.mobiles.map((m) => (
                  <li key={m.href}>
                    <a href={m.href} className="hover:text-mint">
                      {m.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${clinic.email}`} className="hover:text-mint">
                    {clinic.email}
                  </a>
                </li>
                <li className="pt-2 text-sand-100/60">
                  {clinic.address.line2}, {clinic.address.line3}
                </li>
              </ul>
            </div>
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-sand-100/50">Menu</p>
              <ul className="mt-4 space-y-2 text-[14.5px] text-sand-100/85">
                {(['sobre', 'tratamentos', 'resultados', 'equipa', 'marcacao'] as const).map((id, i) => (
                  <li key={id}>
                    <button onClick={() => scrollToId(id)} className="hover:text-mint">
                      {t([tx.nav.about, tx.nav.treatments, tx.nav.results, tx.nav.team, tx.nav.book][i])}
                    </button>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex gap-2">
                <a href={clinic.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-mint hover:text-ink">
                  <InstagramIcon className="h-5 w-5" />
                </a>
                <a href={clinic.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-mint hover:text-ink">
                  <FacebookIcon className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          <p className="pointer-events-none mt-14 select-none text-center font-display text-[18vw] font-light leading-[0.8] tracking-tight text-white/[0.06] lg:text-[13rem]" aria-hidden>
            Dental House
          </p>

          <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6 text-[12px] text-sand-100/55 lg:flex-row lg:items-center lg:justify-between">
            <p>
              © {new Date().getFullYear()} {clinic.legalName}. {t(tx.footer.rights)}
            </p>
            <p className="flex flex-wrap gap-x-4 gap-y-1">
              <span>NIPC {clinic.nipc}</span>
              <span>ERS {clinic.ers}</span>
              <span>
                {t(tx.footer.license)} {clinic.license}
              </span>
              <a href="https://www.livroreclamacoes.pt/" target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:text-mint hover:underline">
                {t(tx.footer.complaints)}
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

/** Botão de WhatsApp fixo + barra "Marcar consulta" no telemóvel */
export function FloatingActions() {
  const { t } = useLang();
  const { book } = useBooking();
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  const [nearBooking, setNearBooking] = useState(false);
  useMotionValueEvent(scrollY, 'change', (v) => setShow(v > 500));

  useEffect(() => {
    const el = document.getElementById('marcacao');
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => setNearBooking(e.isIntersecting), { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const wa = `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(t({ pt: 'Olá Dental House! Gostaria de mais informações.', en: 'Hello Dental House! I would like more information.' }))}`;

  return (
    <>
      <motion.a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t(tx.wa)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 2 }}
        className="group fixed bottom-24 right-4 z-40 flex items-center gap-2 sm:bottom-6 sm:right-6"
      >
        <span className="pointer-events-none hidden translate-x-2 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-ink opacity-0 shadow-soft transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
          {t(tx.wa)}
        </span>
        <span className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,.7)] transition-transform duration-300 group-hover:scale-110">
          <span className="absolute inset-0 animate-pulseRing rounded-full bg-[#25D366]/60" />
          <WhatsappIcon className="relative h-7 w-7" />
        </span>
      </motion.a>

      <AnimatePresence>
        {show && !nearBooking && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.5, ease }}
            className="fixed inset-x-3 bottom-3 z-40 sm:hidden"
          >
            <div className="flex items-center justify-between gap-3 rounded-full bg-ink p-1.5 pl-5 text-sand-50 shadow-lift">
              <span className="text-[12.5px] font-semibold leading-tight">
                {t({ pt: 'Marque online em 1 minuto', en: 'Book online in 1 minute' })}
              </span>
              <Button variant="mint" size="sm" onClick={() => book()}>
                {t(tx.nav.book)}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
