import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { IconAlertCircle, IconArrowLeft, IconBrandWhatsapp, IconCheck, IconPhone, IconStethoscope } from '@tabler/icons-react';
import { clinic, schedule, treatments } from '../data/clinic';
import { tx, useLang, type Lang } from '../i18n';
import { Button, Reveal, ease } from '../components/ui';
import { useBooking } from '../components/booking-store';

type Opt = { id: string; title: { pt: string; en: string }; sub: { pt: string; en: string }; image?: string };

const options: Opt[] = [
  { id: 'avaliacao', title: tx.booking.evaluation, sub: tx.booking.evaluationSub },
  { id: 'urgencia', title: tx.booking.urgent, sub: tx.booking.urgentSub },
  ...treatments.map((t) => ({ id: t.id, title: t.title, sub: t.short, image: t.image })),
];

const pad = (n: number) => String(n).padStart(2, '0');
const fmtTime = (m: number) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
const sameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString();
const locale = (l: Lang) => (l === 'pt' ? 'pt-PT' : 'en-GB');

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
  const minNow = sameDay(day, now) ? now.getHours() * 60 + now.getMinutes() + 60 : -1;
  const out: number[] = [];
  for (const [a, b] of schedule.blocks(day.getDay())) {
    for (let m = a; m + schedule.slotMinutes <= b; m += schedule.slotMinutes) if (m >= minNow) out.push(m);
  }
  return out;
}

const choice = (sel: boolean) =>
  `transition-all duration-300 ${sel ? 'border-petrol bg-petrol text-white' : 'border-line bg-white hover:border-ink/30'}`;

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
    if (!/^\+?\d{9,15}$/.test(phone.replace(/[\s()-]/g, ''))) e.phone = t(tx.booking.errPhone);
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const dateLabel = day ? day.toLocaleDateString(locale(lang), { weekday: 'long', day: 'numeric', month: 'long' }) : '';

  const message = useMemo(() => {
    if (!opt || !day || time === null) return '';
    const pt = lang === 'pt';
    return [
      pt ? 'Olá Dental House! Gostaria de marcar uma consulta.' : 'Hello Dental House! I would like to book an appointment.',
      '',
      `• ${pt ? 'Tratamento' : 'Treatment'}: ${opt.title[lang]}`,
      `• ${pt ? 'Data' : 'Date'}: ${dateLabel}`,
      `• ${pt ? 'Hora' : 'Time'}: ${fmtTime(time)}`,
      `• ${pt ? 'Nome' : 'Name'}: ${name.trim()}`,
      `• ${pt ? 'Telemóvel' : 'Phone'}: ${phone.trim()}`,
      `• ${pt ? 'Primeira consulta' : 'First visit'}: ${first ? (pt ? 'Sim' : 'Yes') : pt ? 'Não' : 'No'}`,
      ...(notes.trim() ? [`• ${pt ? 'Observações' : 'Notes'}: ${notes.trim()}`] : []),
      '',
      pt ? 'Aguardo a vossa confirmação. Obrigado!' : 'Looking forward to your confirmation. Thank you!',
    ].join('\n');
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

  return (
    <section id="marcacao" className="relative bg-ink py-24 text-white sm:py-32">
      <div className="wrap grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
        {/* esquerda */}
        <div className="flex flex-col lg:col-span-4">
          <Reveal>
            <p className="eyebrow !text-white/55">{t(tx.booking.label)}</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="h2 mt-5">{t(tx.booking.title)}</h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-sm text-[16px] leading-[1.7] text-white/60">{t(tx.booking.text)}</p>
          </Reveal>

          <ol className="mt-12 hidden border-t border-white/10 lg:block">
            {tx.booking.steps.map((s, i) => {
              const done = i < step || sent;
              const current = i === step && !sent;
              return (
                <li key={i} className="border-b border-white/10">
                  <button
                    disabled={i > step || sent}
                    onClick={() => goto(i)}
                    className="flex w-full items-center justify-between py-4 text-left"
                  >
                    <span className={`flex items-center gap-4 text-[15px] transition-colors ${current ? 'text-white' : done ? 'text-white/70' : 'text-white/35'}`}>
                      <span className="w-5 text-[12px] tabular-nums text-white/40">0{i + 1}</span>
                      {t(s)}
                    </span>
                    {done && <IconCheck size={16} stroke={1.8} className="text-white/60" />}
                    {current && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="mt-auto hidden pt-12 lg:block">
            <p className="text-[13px] text-white/45">{t(tx.booking.or)}</p>
            <a href={clinic.phoneHref} className="mt-2 inline-flex items-center gap-2.5 text-[20px] font-light tracking-[-0.01em] hover:text-white/80">
              <IconPhone size={18} stroke={1.5} /> {clinic.phone}
            </a>
          </div>
        </div>

        {/* formulário */}
        <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
          <div className="overflow-hidden rounded-3xl bg-paper text-ink">
            <div className="h-[3px] bg-stone-100">
              <motion.div className="h-full bg-petrol" animate={{ width: sent ? '100%' : `${((step + 1) / 5) * 100}%` }} transition={{ duration: 0.7, ease }} />
            </div>

            <div className="flex items-center justify-between px-6 pt-6 sm:px-10 sm:pt-8">
              <span className="text-[12.5px] tabular-nums text-muted">
                {sent ? t(tx.booking.done) : `${t(tx.booking.steps[step])} · ${step + 1}/5`}
              </span>
              {step > 0 && !sent && (
                <button onClick={() => goto(step - 1)} className="inline-flex items-center gap-1.5 text-[13px] text-muted transition-colors hover:text-ink">
                  <IconArrowLeft size={15} stroke={1.6} /> {t(tx.booking.back)}
                </button>
              )}
            </div>

            <div className="relative min-h-[480px] px-6 pb-8 pt-5 sm:px-10 sm:pb-10">
              <AnimatePresence mode="wait" custom={dir}>
                {sent ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease }}
                    className="flex min-h-[430px] flex-col items-center justify-center text-center"
                  >
                    <motion.span
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.6, ease, delay: 0.1 }}
                      className="grid h-16 w-16 place-items-center rounded-full border border-petrol text-petrol"
                    >
                      <IconCheck size={26} stroke={1.6} />
                    </motion.span>
                    <h3 className="mt-6 text-[1.9rem] font-light tracking-tighter2">{t(tx.booking.done)}</h3>
                    <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">{t(tx.booking.doneText)}</p>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                      <Button href={waUrl} target="_blank" icon={<IconBrandWhatsapp size={18} stroke={1.6} />} arrow={false}>
                        WhatsApp
                      </Button>
                      <button onClick={reset} className="text-[14px] text-muted underline-offset-4 hover:text-ink hover:underline">
                        {t(tx.booking.again)}
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={step}
                    custom={dir}
                    initial={{ x: dir * 30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: dir * -30, opacity: 0 }}
                    transition={{ duration: 0.4, ease }}
                  >
                    {step === 0 && (
                      <Step title={t(tx.booking.q1)}>
                        <div className="no-scrollbar grid max-h-[410px] gap-2 overflow-y-auto sm:grid-cols-2" data-lenis-prevent>
                          {options.map((o) => {
                            const sel = treatment === o.id;
                            return (
                              <button
                                key={o.id}
                                onClick={() => {
                                  setTreatment(o.id);
                                  window.setTimeout(() => goto(1), 160);
                                }}
                                className={`flex items-center gap-3.5 rounded-xl border p-2.5 pr-4 text-left ${choice(sel)}`}
                              >
                                {o.image ? (
                                  <img src={o.image} alt="" loading="lazy" className="h-11 w-11 shrink-0 rounded-lg object-cover" />
                                ) : (
                                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg ${sel ? 'bg-white/15' : 'bg-stone-100 text-petrol'}`}>
                                    {o.id === 'urgencia' ? <IconAlertCircle size={20} stroke={1.5} /> : <IconStethoscope size={20} stroke={1.5} />}
                                  </span>
                                )}
                                <span className="min-w-0">
                                  <span className="block truncate text-[14.5px] font-medium">{t(o.title)}</span>
                                  <span className={`block truncate text-[12.5px] ${sel ? 'text-white/70' : 'text-muted'}`}>{t(o.sub)}</span>
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </Step>
                    )}

                    {step === 1 && (
                      <Step title={t(tx.booking.q2)} sub={opt ? t(opt.title) : undefined}>
                        <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
                          {days.map((d) => {
                            const avail = slotsFor(d).length > 0;
                            const sel = !!day && sameDay(d, day);
                            return (
                              <button
                                key={d.toISOString()}
                                disabled={!avail}
                                onClick={() => {
                                  setDay(d);
                                  setTime(null);
                                  window.setTimeout(() => goto(2), 160);
                                }}
                                className={`flex flex-col items-center rounded-xl border py-2.5 disabled:cursor-not-allowed disabled:border-transparent disabled:bg-transparent disabled:opacity-30 ${choice(sel)}`}
                                aria-label={d.toLocaleDateString(locale(lang), { weekday: 'long', day: 'numeric', month: 'long' })}
                              >
                                <span className={`text-[10.5px] uppercase tracking-wider ${sel ? 'text-white/70' : 'text-muted'}`}>
                                  {d.toLocaleDateString(locale(lang), { weekday: 'short' }).replace('.', '')}
                                </span>
                                <span className="text-[19px] font-light leading-tight tabular-nums">{d.getDate()}</span>
                                <span className={`text-[10.5px] ${sel ? 'text-white/70' : 'text-muted'}`}>
                                  {d.toLocaleDateString(locale(lang), { month: 'short' }).replace('.', '')}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </Step>
                    )}

                    {step === 2 && day && (
                      <Step title={t(tx.booking.q3)} sub={dateLabel}>
                        {slots.length === 0 && <p className="text-muted">{t(tx.booking.noSlots)}</p>}
                        {[
                          { label: tx.booking.morning, list: slots.filter((s) => s < 13 * 60) },
                          { label: tx.booking.afternoon, list: slots.filter((s) => s >= 13 * 60) },
                        ].map(
                          (g) =>
                            g.list.length > 0 && (
                              <div key={g.label.pt} className="mb-6">
                                <p className="mb-2.5 text-[12px] uppercase tracking-[0.14em] text-muted">{t(g.label)}</p>
                                <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
                                  {g.list.map((m) => (
                                    <button
                                      key={m}
                                      onClick={() => {
                                        setTime(m);
                                        window.setTimeout(() => goto(3), 160);
                                      }}
                                      className={`rounded-lg border py-2.5 text-[14px] tabular-nums ${choice(time === m)}`}
                                    >
                                      {fmtTime(m)}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            ),
                        )}
                        <p className="text-[12.5px] text-muted">{t(tx.booking.hint)}</p>
                      </Step>
                    )}

                    {step === 3 && (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (validate()) goto(4);
                        }}
                        noValidate
                      >
                        <Step title={t(tx.booking.q4)}>
                          <div className="space-y-4">
                            <Field label={t(tx.booking.name)} error={errors.name}>
                              <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className="input" />
                            </Field>
                            <Field label={t(tx.booking.phone)} error={errors.phone}>
                              <input
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                autoComplete="tel"
                                inputMode="tel"
                                className="input"
                                placeholder="+351"
                              />
                            </Field>
                            <Field label={t(tx.booking.notes)}>
                              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} className="input resize-none" />
                            </Field>
                            <label className="flex cursor-pointer items-center gap-3 pt-1 text-[14px]">
                              <span className={`grid h-5 w-5 place-items-center rounded-md border transition-colors ${first ? 'border-petrol bg-petrol text-white' : 'border-ink/25 bg-white'}`}>
                                {first && <IconCheck size={13} stroke={2.4} />}
                              </span>
                              <input type="checkbox" className="sr-only" checked={first} onChange={(e) => setFirst(e.target.checked)} />
                              {t(tx.booking.firstVisit)}
                            </label>
                          </div>
                          <Button type="submit" className="mt-8">
                            {t(tx.booking.next)}
                          </Button>
                        </Step>
                      </form>
                    )}

                    {step === 4 && opt && day && time !== null && (
                      <Step title={t(tx.booking.q5)}>
                        <dl className="divide-y divide-line border-y border-line">
                          {[
                            { k: tx.booking.summaryTreatment, v: t(opt.title), s: 0 },
                            { k: tx.booking.summaryWhen, v: `${dateLabel} · ${fmtTime(time)}`, s: 1 },
                            { k: tx.booking.summaryWho, v: `${name} · ${phone}`, s: 3 },
                          ].map((row) => (
                            <div key={row.k.pt} className="flex items-center justify-between gap-4 py-4">
                              <div className="min-w-0">
                                <dt className="text-[12px] uppercase tracking-[0.14em] text-muted">{t(row.k)}</dt>
                                <dd className="mt-1 truncate text-[15.5px] first-letter:uppercase">{row.v}</dd>
                              </div>
                              <button onClick={() => goto(row.s)} className="shrink-0 text-[13px] text-petrol underline-offset-4 hover:underline">
                                {t(tx.booking.edit)}
                              </button>
                            </div>
                          ))}
                        </dl>
                        <Button
                          href={waUrl}
                          target="_blank"
                          size="lg"
                          className="mt-8 w-full"
                          icon={<IconBrandWhatsapp size={19} stroke={1.6} />}
                          arrow={false}
                          onClick={() => window.setTimeout(() => setSent(true), 400)}
                        >
                          {t(tx.booking.send)}
                        </Button>
                        <p className="mt-4 text-center text-[12.5px] text-muted">{t(tx.booking.hint)}</p>
                      </Step>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Step({ title, sub, children }: { title: string; sub?: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="text-[1.6rem] font-light tracking-tighter2">{title}</h3>
      {sub && <p className="mt-1 text-[14px] capitalize text-muted">{sub}</p>}
      <div className="mt-6">{children}</div>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] text-ink/70">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-[12.5px] text-[#A8443B]">{error}</span>}
    </label>
  );
}
