import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { clinic, schedule, treatments } from '../data/clinic';
import { tx, useLang, type Lang } from '../i18n';
import { Button, CheckIcon, ChevronLeft, PhoneIcon, Reveal, SplitWords, WhatsappIcon, ease } from '../components/ui';
import { useBooking } from '../components/booking-store';

type Opt = { id: string; title: { pt: string; en: string }; sub: { pt: string; en: string }; image?: string };

const extra: Opt[] = [
  { id: 'avaliacao', title: tx.booking.evaluation, sub: tx.booking.evaluationSub },
  { id: 'urgencia', title: tx.booking.urgent, sub: tx.booking.urgentSub },
];
const options: Opt[] = [...extra, ...treatments.map((t) => ({ id: t.id, title: t.title, sub: t.short, image: t.image }))];

const pad = (n: number) => String(n).padStart(2, '0');
const fmtTime = (m: number) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
const sameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString();

function nextDays(count: number) {
  const out: Date[] = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  for (let i = 0; i < count; i++) {
    out.push(new Date(d));
    d.setDate(d.getDate() + 1);
  }
  return out;
}

function slotsFor(day: Date) {
  const now = new Date();
  const minNow = sameDay(day, now) ? now.getHours() * 60 + now.getMinutes() + 60 : -1; // pelo menos 1h de antecedência
  const out: number[] = [];
  for (const [a, b] of schedule.blocks(day.getDay())) {
    for (let m = a; m + schedule.slotMinutes <= b; m += schedule.slotMinutes) if (m >= minNow) out.push(m);
  }
  return out;
}

const locale = (l: Lang) => (l === 'pt' ? 'pt-PT' : 'en-GB');

export function Booking() {
  const { t, lang } = useLang();
  const { treatment, setTreatment } = useBooking();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [day, setDay] = useState<Date | null>(null);
  const [time, setTime] = useState<number | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [first, setFirst] = useState(true);
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [sent, setSent] = useState(false);

  const days = useMemo(() => nextDays(28), []);
  const slots = useMemo(() => (day ? slotsFor(day) : []), [day]);
  const opt = options.find((o) => o.id === treatment) ?? null;

  // quando alguém clica "Marcar este tratamento" noutra secção, salta para o passo do dia
  useEffect(() => {
    if (treatment && step === 0 && !sent) {
      setDir(1);
      setStep(1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [treatment]);

  const goto = (s: number) => {
    setDir(s > step ? 1 : -1);
    setStep(s);
  };

  const validate = () => {
    const e: typeof errors = {};
    if (name.trim().length < 3) e.name = t(tx.booking.errName);
    const digits = phone.replace(/[^\d+]/g, '');
    if (!/^(\+?\d{9,15})$/.test(digits)) e.phone = t(tx.booking.errPhone);
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const dateLabel = day
    ? day.toLocaleDateString(locale(lang), { weekday: 'long', day: 'numeric', month: 'long' })
    : '';

  const message = useMemo(() => {
    if (!opt || !day || time === null) return '';
    const lines =
      lang === 'pt'
        ? [
            'Olá Dental House! Gostaria de marcar uma consulta.',
            '',
            `• Tratamento: ${opt.title.pt}`,
            `• Data: ${dateLabel}`,
            `• Hora: ${fmtTime(time)}`,
            `• Nome: ${name.trim()}`,
            `• Telemóvel: ${phone.trim()}`,
            `• Primeira consulta: ${first ? 'Sim' : 'Não'}`,
            ...(notes.trim() ? [`• Observações: ${notes.trim()}`] : []),
            '',
            'Aguardo a vossa confirmação. Obrigado!',
          ]
        : [
            'Hello Dental House! I would like to book an appointment.',
            '',
            `• Treatment: ${opt.title.en}`,
            `• Date: ${dateLabel}`,
            `• Time: ${fmtTime(time)}`,
            `• Name: ${name.trim()}`,
            `• Phone: ${phone.trim()}`,
            `• First visit: ${first ? 'Yes' : 'No'}`,
            ...(notes.trim() ? [`• Notes: ${notes.trim()}`] : []),
            '',
            'Looking forward to your confirmation. Thank you!',
          ];
    return lines.join('\n');
  }, [opt, day, time, name, phone, first, notes, lang, dateLabel]);

  const waUrl = `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(message)}`;

  const reset = () => {
    setSent(false);
    setTreatment(null);
    setDay(null);
    setTime(null);
    setNotes('');
    goto(0);
  };

  const variants = {
    enter: (d: number) => ({ x: d * 40, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d * -40, opacity: 0 }),
  };

  return (
    <section id="marcacao" className="relative px-3 py-6 sm:px-5">
      <div className="noise relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] bg-ink text-sand-50 sm:rounded-5xl">
        <div className="pointer-events-none absolute -left-40 -top-40 h-[560px] w-[560px] rounded-full bg-petrol-500/40 blur-[140px]" />
        <div className="pointer-events-none absolute -bottom-40 right-0 h-[480px] w-[480px] rounded-full bg-mint/15 blur-[140px]" />

        <div className="container-x relative grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-24">
          {/* lado esquerdo */}
          <div className="flex flex-col">
            <Reveal>
              <span className="tag tag-light">{t(tx.booking.tag)}</span>
            </Reveal>
            <SplitWords as="h2" text={t(tx.booking.title)} className="h2 mt-6" />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md text-[16px] leading-relaxed text-sand-100/70">{t(tx.booking.text)}</p>
            </Reveal>

            <ol className="mt-10 hidden space-y-1 lg:block">
              {tx.booking.steps.map((s, i) => {
                const done = i < step || sent;
                const current = i === step && !sent;
                return (
                  <li key={i}>
                    <button
                      disabled={i > step || sent}
                      onClick={() => goto(i)}
                      className="flex w-full items-center gap-4 rounded-2xl px-3 py-2.5 text-left transition-colors enabled:hover:bg-white/5"
                    >
                      <span
                        className={`grid h-8 w-8 place-items-center rounded-full text-[13px] font-bold transition-all duration-500 ${
                          done ? 'bg-mint text-ink' : current ? 'bg-white text-ink' : 'bg-white/10 text-sand-100/50'
                        }`}
                      >
                        {done ? <CheckIcon className="h-4 w-4" /> : i + 1}
                      </span>
                      <span className={`text-[15px] font-semibold ${current ? 'text-white' : done ? 'text-sand-100/80' : 'text-sand-100/40'}`}>
                        {t(s)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="mt-auto hidden pt-10 lg:block">
              <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-sand-100/50">{t(tx.booking.or)}</p>
              <a href={clinic.phoneHref} className="mt-2 inline-flex items-center gap-2 font-display text-2xl hover:text-mint">
                <PhoneIcon className="h-5 w-5" /> {clinic.phone}
              </a>
            </div>
          </div>

          {/* cartão do formulário */}
          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-4xl bg-sand-50 text-ink shadow-lift">
              {/* barra de progresso */}
              <div className="h-1.5 w-full bg-sand-200">
                <motion.div
                  className="h-full bg-gradient-to-r from-petrol-500 to-mint"
                  animate={{ width: sent ? '100%' : `${((step + 1) / 5) * 100}%` }}
                  transition={{ duration: 0.7, ease }}
                />
              </div>

              <div className="flex items-center justify-between px-6 pt-6 sm:px-9 sm:pt-8">
                <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-muted">
                  {sent ? '✓' : `${step + 1} / 5`} · {sent ? t(tx.booking.done) : t(tx.booking.steps[step])}
                </span>
                {step > 0 && !sent && (
                  <button onClick={() => goto(step - 1)} className="inline-flex items-center gap-1 text-[13px] font-semibold text-muted hover:text-ink">
                    <ChevronLeft className="h-4 w-4" /> {t(tx.booking.back)}
                  </button>
                )}
              </div>

              <div className="relative min-h-[470px] px-6 pb-7 pt-4 sm:px-9 sm:pb-9">
                <AnimatePresence mode="wait" custom={dir}>
                  {sent ? (
                    <motion.div
                      key="sent"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, ease }}
                      className="flex min-h-[420px] flex-col items-center justify-center text-center"
                    >
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }}
                        className="grid h-20 w-20 place-items-center rounded-full bg-mint text-ink"
                      >
                        <CheckIcon className="h-9 w-9" />
                      </motion.span>
                      <h3 className="mt-6 font-display text-3xl font-light">{t(tx.booking.done)}</h3>
                      <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">{t(tx.booking.doneText)}</p>
                      <div className="mt-8 flex flex-wrap justify-center gap-3">
                        <Button href={waUrl} target="_blank" variant="primary">
                          <span className="inline-flex items-center gap-2">
                            <WhatsappIcon className="h-4 w-4" /> WhatsApp
                          </span>
                        </Button>
                        <button onClick={reset} className="px-4 text-[14px] font-semibold text-muted hover:text-ink">
                          {t(tx.booking.again)}
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={step}
                      custom={dir}
                      variants={variants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.45, ease }}
                    >
                      {/* 1. Tratamento */}
                      {step === 0 && (
                        <div>
                          <h3 className="font-display text-[1.7rem] font-light">{t(tx.booking.q1)}</h3>
                          <div className="no-scrollbar mt-5 grid max-h-[400px] grid-cols-1 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2" data-lenis-prevent>
                            {options.map((o) => {
                              const sel = treatment === o.id;
                              return (
                                <button
                                  key={o.id}
                                  onClick={() => {
                                    setTreatment(o.id);
                                    setTimeout(() => goto(1), 180);
                                  }}
                                  className={`group flex items-center gap-3 rounded-2xl border p-2.5 pr-4 text-left transition-all duration-300 ${
                                    sel ? 'border-petrol bg-petrol text-sand-50' : 'border-ink/10 bg-white hover:-translate-y-0.5 hover:border-petrol/40 hover:shadow-soft'
                                  }`}
                                >
                                  {o.image ? (
                                    <img src={o.image} alt="" loading="lazy" className="h-12 w-12 shrink-0 rounded-xl object-cover" />
                                  ) : (
                                    <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${o.id === 'urgencia' ? 'bg-gold/25 text-[#8a6a33]' : 'bg-mint/40 text-petrol'}`}>
                                      {o.id === 'urgencia' ? (
                                        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden>
                                          <path d="M12 3v10m0 4v.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                                        </svg>
                                      ) : (
                                        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden>
                                          <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2" />
                                          <path d="m16 16 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                        </svg>
                                      )}
                                    </span>
                                  )}
                                  <span className="min-w-0">
                                    <span className="block truncate text-[14.5px] font-bold">{t(o.title)}</span>
                                    <span className={`block truncate text-[12.5px] ${sel ? 'text-sand-100/70' : 'text-muted'}`}>{t(o.sub)}</span>
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* 2. Dia */}
                      {step === 1 && (
                        <div>
                          <h3 className="font-display text-[1.7rem] font-light">{t(tx.booking.q2)}</h3>
                          {opt && <p className="mt-1 text-[14px] text-muted">{t(opt.title)}</p>}
                          <div className="mt-5 grid grid-cols-4 gap-2 sm:grid-cols-7">
                            {days.map((d) => {
                              const avail = slotsFor(d).length > 0;
                              const sel = day && sameDay(d, day);
                              return (
                                <button
                                  key={d.toISOString()}
                                  disabled={!avail}
                                  onClick={() => {
                                    setDay(d);
                                    setTime(null);
                                    setTimeout(() => goto(2), 180);
                                  }}
                                  className={`flex flex-col items-center rounded-2xl border py-2.5 transition-all duration-300 disabled:cursor-not-allowed disabled:border-transparent disabled:bg-transparent disabled:opacity-30 ${
                                    sel ? 'border-petrol bg-petrol text-sand-50 shadow-soft' : 'border-ink/10 bg-white hover:-translate-y-0.5 hover:border-petrol/40'
                                  }`}
                                  aria-label={d.toLocaleDateString(locale(lang), { weekday: 'long', day: 'numeric', month: 'long' })}
                                >
                                  <span className={`text-[10.5px] font-bold uppercase tracking-wider ${sel ? 'text-mint' : 'text-muted'}`}>
                                    {d.toLocaleDateString(locale(lang), { weekday: 'short' }).replace('.', '')}
                                  </span>
                                  <span className="font-display text-xl leading-tight">{d.getDate()}</span>
                                  <span className={`text-[10.5px] ${sel ? 'text-sand-100/70' : 'text-muted'}`}>
                                    {d.toLocaleDateString(locale(lang), { month: 'short' }).replace('.', '')}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* 3. Hora */}
                      {step === 2 && day && (
                        <div>
                          <h3 className="font-display text-[1.7rem] font-light">{t(tx.booking.q3)}</h3>
                          <p className="mt-1 text-[14px] capitalize text-muted">{dateLabel}</p>
                          {slots.length === 0 && <p className="mt-6 text-muted">{t(tx.booking.noSlots)}</p>}
                          {[
                            { label: tx.booking.morning, list: slots.filter((s) => s < 13 * 60) },
                            { label: tx.booking.afternoon, list: slots.filter((s) => s >= 13 * 60) },
                          ].map(
                            (g) =>
                              g.list.length > 0 && (
                                <div key={g.label.pt} className="mt-5">
                                  <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-muted">{t(g.label)}</p>
                                  <div className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-5">
                                    {g.list.map((m) => (
                                      <button
                                        key={m}
                                        onClick={() => {
                                          setTime(m);
                                          setTimeout(() => goto(3), 180);
                                        }}
                                        className={`rounded-xl border py-2.5 text-[14px] font-semibold tabular-nums transition-all duration-300 ${
                                          time === m ? 'border-petrol bg-petrol text-sand-50' : 'border-ink/10 bg-white hover:-translate-y-0.5 hover:border-petrol/40'
                                        }`}
                                      >
                                        {fmtTime(m)}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              ),
                          )}
                          <p className="mt-6 text-[12.5px] text-muted">{t(tx.booking.hint)}</p>
                        </div>
                      )}

                      {/* 4. Dados */}
                      {step === 3 && (
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            if (validate()) goto(4);
                          }}
                          noValidate
                        >
                          <h3 className="font-display text-[1.7rem] font-light">{t(tx.booking.q4)}</h3>
                          <div className="mt-5 space-y-4">
                            <Field label={t(tx.booking.name)} error={errors.name}>
                              <input
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                autoComplete="name"
                                className="input"
                                placeholder="Maria Silva"
                              />
                            </Field>
                            <Field label={t(tx.booking.phone)} error={errors.phone}>
                              <input
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                autoComplete="tel"
                                inputMode="tel"
                                className="input"
                                placeholder="912 345 678"
                              />
                            </Field>
                            <Field label={t(tx.booking.notes)}>
                              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} className="input resize-none" />
                            </Field>
                            <label className="flex cursor-pointer items-center gap-3 text-[14px]">
                              <span
                                className={`grid h-6 w-6 place-items-center rounded-lg border transition-colors ${first ? 'border-petrol bg-petrol text-sand-50' : 'border-ink/20 bg-white'}`}
                              >
                                {first && <CheckIcon className="h-4 w-4" />}
                              </span>
                              <input type="checkbox" className="sr-only" checked={first} onChange={(e) => setFirst(e.target.checked)} />
                              {t(tx.booking.firstVisit)}
                            </label>
                          </div>
                          <Button type="submit" className="mt-7 w-full sm:w-auto">
                            {t(tx.booking.next)}
                          </Button>
                        </form>
                      )}

                      {/* 5. Confirmar */}
                      {step === 4 && opt && day && time !== null && (
                        <div>
                          <h3 className="font-display text-[1.7rem] font-light">{t(tx.booking.q5)}</h3>
                          <dl className="mt-5 divide-y divide-ink/10 rounded-3xl border border-ink/10 bg-white">
                            {[
                              { k: tx.booking.summaryTreatment, v: t(opt.title), s: 0 },
                              { k: tx.booking.summaryWhen, v: `${dateLabel} · ${fmtTime(time)}`, s: 1 },
                              { k: tx.booking.summaryWho, v: `${name} · ${phone}`, s: 3 },
                            ].map((row) => (
                              <div key={row.k.pt} className="flex items-center justify-between gap-4 px-5 py-4">
                                <div className="min-w-0">
                                  <dt className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-muted">{t(row.k)}</dt>
                                  <dd className="mt-0.5 truncate text-[15px] font-semibold first-letter:uppercase">{row.v}</dd>
                                </div>
                                <button onClick={() => goto(row.s)} className="shrink-0 text-[12.5px] font-semibold text-petrol-500 hover:underline">
                                  {lang === 'pt' ? 'Alterar' : 'Edit'}
                                </button>
                              </div>
                            ))}
                          </dl>
                          <Button
                            href={waUrl}
                            target="_blank"
                            size="lg"
                            className="mt-7 w-full"
                            onClick={() => setTimeout(() => setSent(true), 400)}
                          >
                            <span className="inline-flex items-center gap-2">
                              <WhatsappIcon className="h-5 w-5" /> {t(tx.booking.send)}
                            </span>
                          </Button>
                          <p className="mt-4 text-center text-[12.5px] text-muted">{t(tx.booking.hint)}</p>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-semibold text-ink/80">{label}</span>
      {children}
      <AnimatePresence>
        {error && (
          <motion.span
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1.5 block text-[12.5px] font-semibold text-[#B4483F]"
          >
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </label>
  );
}
