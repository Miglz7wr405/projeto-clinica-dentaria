import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  IconAlertCircle,
  IconArrowLeft,
  IconArrowRight,
  IconBrandWhatsapp,
  IconCalendarEvent,
  IconCheck,
  IconChevronLeft,
  IconChevronRight,
  IconClock,
  IconPhone,
  IconStethoscope,
  IconUser,
  IconX,
} from '@tabler/icons-react';
import { clinic, schedule, treatments } from '../data/clinic';
import { tx, useLang, type Lang } from '../i18n';
import { Button, Logo, PhotoReveal, Reveal, ease } from '../components/ui';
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
const DAYS_AHEAD = 60;

const today = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

function slotsFor(day: Date) {
  const now = new Date();
  const minNow = sameDay(day, now) ? now.getHours() * 60 + now.getMinutes() + 60 : -1;
  const out: number[] = [];
  for (const [a, b] of schedule.blocks(day.getDay())) {
    for (let m = a; m + schedule.slotMinutes <= b; m += schedule.slotMinutes) if (m >= minNow) out.push(m);
  }
  return out;
}

function isBookable(d: Date) {
  const t0 = today();
  const max = new Date(t0);
  max.setDate(max.getDate() + DAYS_AHEAD);
  return d >= t0 && d <= max && slotsFor(d).length > 0;
}

/** Grelha de um mês, a começar à segunda-feira. */
function monthGrid(year: number, month: number) {
  const first = new Date(year, month, 1);
  const lead = (first.getDay() + 6) % 7;
  const days = new Date(year, month + 1, 0).getDate();
  const cells: (Date | null)[] = Array.from({ length: lead }, () => null);
  for (let d = 1; d <= days; d++) cells.push(new Date(year, month, d));
  while (cells.length % 7) cells.push(null);
  return cells;
}

const choice = (sel: boolean) =>
  `transition-all duration-300 ${sel ? 'border-petrol bg-petrol text-white shadow-card' : 'border-line bg-white hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-card'}`;

/* =====================================================================
   Modal de marcação (ecrã grande)
   ===================================================================== */
export function BookingModal() {
  const { t, lang } = useLang();
  const { treatment, setTreatment, isOpen, close } = useBooking();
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
  const t0 = today();
  const [view, setView] = useState({ y: t0.getFullYear(), m: t0.getMonth() });
  const panelRef = useRef<HTMLDivElement>(null);

  const opt = options.find((o) => o.id === treatment) ?? null;
  const slots = useMemo(() => (day ? slotsFor(day) : []), [day]);

  const goto = (s: number) => {
    setDir(s > step ? 1 : -1);
    setStep(s);
  };

  // abrir com um tratamento já escolhido → salta para o passo do dia
  useEffect(() => {
    if (isOpen && treatment && step === 0 && !sent) {
      setDir(1);
      setStep(1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, treatment]);

  // bloquear scroll da página, Esc para fechar, foco no painel
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    const id = window.setTimeout(() => panelRef.current?.focus(), 50);
    return () => {
      document.body.style.overflow = '';
      lenis?.start();
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(id);
    };
  }, [isOpen, close]);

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
    setDir(-1);
    setStep(0);
  };

  // pode avançar com "Continuar"?
  const canNext = [!!opt, !!day, time !== null, true, false][step];
  const next = () => {
    if (step === 3) {
      if (validate()) goto(4);
      return;
    }
    if (canNext) goto(step + 1);
  };

  const stepTitle = sent ? t(tx.booking.done) : [tx.booking.q1, tx.booking.q2, tx.booking.q3, tx.booking.q4, tx.booking.q5].map(t)[step];

  // meses que se podem ver (até 60 dias à frente)
  const maxDate = new Date(t0);
  maxDate.setDate(maxDate.getDate() + DAYS_AHEAD);
  const viewIdx = view.y * 12 + view.m;
  const canPrevMonth = viewIdx > t0.getFullYear() * 12 + t0.getMonth();
  const canNextMonth = viewIdx < maxDate.getFullYear() * 12 + maxDate.getMonth();
  const shiftMonth = (d: number) => {
    const i = viewIdx + d;
    setView({ y: Math.floor(i / 12), m: i % 12 });
  };
  const weekdays = lang === 'pt' ? ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const summary = [
    { I: IconStethoscope, k: tx.booking.summaryTreatment, v: opt ? t(opt.title) : null },
    { I: IconCalendarEvent, k: { pt: 'Dia', en: 'Day' }, v: day ? dateLabel : null },
    { I: IconClock, k: { pt: 'Hora', en: 'Time' }, v: time !== null ? fmtTime(time) : null },
    { I: IconUser, k: tx.booking.summaryWho, v: step >= 4 && name ? name : null },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-stretch justify-center bg-[#0b1110]/70 backdrop-blur-md sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={close}
          data-lenis-prevent
        >
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={t(tx.booking.title)}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ duration: 0.55, ease }}
            className="relative grid h-[100dvh] w-full grid-cols-1 overflow-hidden bg-paper outline-none sm:h-[min(88vh,840px)] sm:max-w-[1180px] sm:rounded-[28px] sm:shadow-[0_40px_120px_-20px_rgba(0,0,0,.55)] lg:grid-cols-[380px_minmax(0,1fr)]"
          >
            {/* ---------------- coluna esquerda (computador) ---------------- */}
            <aside className="relative hidden flex-col overflow-hidden bg-petrol text-white lg:flex">
              <div className="relative h-[27%] shrink-0">
                <img src="/media/galeria/71-2J9A2931.webp" alt="Receção da Dental House" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-petrol" />
                <Logo white className="absolute left-7 top-6 h-8" />
              </div>

              <div className="flex flex-1 flex-col px-7 pb-7">
                <ol className="space-y-1">
                  {tx.booking.steps.map((s, i) => {
                    const done = i < step || sent;
                    const current = i === step && !sent;
                    return (
                      <li key={i}>
                        <button
                          disabled={i > step || sent}
                          onClick={() => goto(i)}
                          className={`flex w-full items-center gap-4 rounded-xl px-3 py-2 text-left transition-colors ${current ? 'bg-white/10' : 'enabled:hover:bg-white/5'}`}
                        >
                          <span
                            className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border text-[12px] tabular-nums transition-all duration-500 ${
                              done ? 'border-white bg-white text-petrol' : current ? 'border-white text-white' : 'border-white/25 text-white/40'
                            }`}
                          >
                            {done ? <IconCheck size={14} stroke={2.2} /> : i + 1}
                          </span>
                          <span className={`text-[15px] ${current ? 'text-white' : done ? 'text-white/75' : 'text-white/40'}`}>{t(s)}</span>
                        </button>
                      </li>
                    );
                  })}
                </ol>

                <div className="mt-5 space-y-2.5 border-t border-white/15 pt-5">
                  {summary.map(({ I, k, v }) => (
                    <div key={k.pt} className="flex items-start gap-3">
                      <I size={17} stroke={1.5} className={`mt-0.5 shrink-0 ${v ? 'text-white' : 'text-white/30'}`} />
                      <div className="min-w-0">
                        <p className="text-[11px] uppercase tracking-[0.14em] text-white/45">{t(k)}</p>
                        <AnimatePresence mode="wait">
                          <motion.p
                            key={v ?? 'empty'}
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className={`truncate text-[14.5px] first-letter:uppercase ${v ? 'text-white' : 'text-white/30'}`}
                          >
                            {v ?? '—'}
                          </motion.p>
                        </AnimatePresence>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-auto pt-4">
                  <p className="text-[12.5px] text-white/50">{t(tx.booking.or)}</p>
                  <a href={clinic.phoneHref} className="mt-1 inline-flex items-center gap-2 text-[17px] font-light hover:text-white/80">
                    <IconPhone size={16} stroke={1.5} /> {clinic.phone}
                  </a>
                </div>
              </div>
            </aside>

            {/* ---------------- coluna direita ---------------- */}
            <div className="flex min-h-0 flex-col">
              {/* topo */}
              <div className="shrink-0 border-b border-line px-5 pb-4 pt-4 sm:px-10 sm:pt-8">
                <div className="flex items-center justify-between gap-4">
                  <Logo className="h-7 lg:hidden" />
                  <p className="hidden text-[12.5px] uppercase tracking-[0.16em] text-muted lg:block">
                    {t(tx.booking.label)} · {sent ? '✓' : `${step + 1}/5`}
                  </p>
                  <button
                    onClick={close}
                    className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink transition-all hover:rotate-90 hover:border-ink/30"
                    aria-label={t(tx.treatments.close)}
                  >
                    <IconX size={18} stroke={1.6} />
                  </button>
                </div>
                {/* progresso (telemóvel) */}
                <div className="mt-4 flex gap-1.5 lg:hidden">
                  {tx.booking.steps.map((_, i) => (
                    <span key={i} className={`h-[3px] flex-1 rounded-full transition-colors duration-500 ${i <= step || sent ? 'bg-petrol' : 'bg-stone-200'}`} />
                  ))}
                </div>
                <AnimatePresence mode="wait">
                  <motion.h2
                    key={stepTitle}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.35, ease }}
                    className="mt-4 text-[1.75rem] font-light leading-tight tracking-tighter2 sm:mt-5 sm:text-[2.4rem]"
                  >
                    {stepTitle}
                  </motion.h2>
                </AnimatePresence>
                {/* resumo compacto (telemóvel) */}
                {!sent && (opt || day) && (
                  <p className="mt-1.5 truncate text-[13px] text-muted first-letter:uppercase lg:hidden">
                    {[opt && t(opt.title), day && dateLabel, time !== null && fmtTime(time)].filter(Boolean).join(' · ')}
                  </p>
                )}
              </div>

              {/* conteúdo */}
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-10 sm:py-8" data-lenis-prevent>
                <AnimatePresence mode="wait" custom={dir}>
                  {sent ? (
                    <motion.div
                      key="sent"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, ease }}
                      className="flex min-h-full flex-col items-center justify-center py-10 text-center"
                    >
                      <motion.span
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 220, damping: 16, delay: 0.1 }}
                        className="grid h-20 w-20 place-items-center rounded-full bg-[#25D366] text-white shadow-float"
                      >
                        <IconCheck size={34} stroke={2} />
                      </motion.span>
                      <p className="mt-7 max-w-md text-[17px] leading-relaxed text-muted">{t(tx.booking.doneText)}</p>
                      <p className="mt-3 text-[14px] text-muted">
                        WhatsApp · <span className="text-ink">+351 929 014 030</span>
                      </p>
                      <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                        <Button href={waUrl} target="_blank" size="lg" icon={<IconBrandWhatsapp size={19} stroke={1.6} />} arrow={false}>
                          {t({ pt: 'Abrir o WhatsApp outra vez', en: 'Open WhatsApp again' })}
                        </Button>
                        <button onClick={reset} className="text-[14.5px] text-muted underline-offset-4 hover:text-ink hover:underline">
                          {t(tx.booking.again)}
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={step}
                      custom={dir}
                      initial={{ x: dir * 36, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: dir * -36, opacity: 0 }}
                      transition={{ duration: 0.4, ease }}
                    >
                      {/* 1. Tratamento */}
                      {step === 0 && (
                        <div>
                          <div className="grid gap-3 sm:grid-cols-2">
                            {options.slice(0, 2).map((o) => {
                              const sel = treatment === o.id;
                              const Icon = o.id === 'urgencia' ? IconAlertCircle : IconStethoscope;
                              return (
                                <button
                                  key={o.id}
                                  onClick={() => {
                                    setTreatment(o.id);
                                    window.setTimeout(() => goto(1), 180);
                                  }}
                                  className={`flex items-center gap-4 rounded-2xl border p-5 text-left ${choice(sel)}`}
                                >
                                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${sel ? 'bg-white/15' : 'bg-stone-100 text-petrol'}`}>
                                    <Icon size={22} stroke={1.5} />
                                  </span>
                                  <span>
                                    <span className="block text-[16.5px] font-medium">{t(o.title)}</span>
                                    <span className={`mt-0.5 block text-[13.5px] ${sel ? 'text-white/70' : 'text-muted'}`}>{t(o.sub)}</span>
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                          <p className="mb-3 mt-8 text-[12px] uppercase tracking-[0.14em] text-muted">{t(tx.treatments.label)}</p>
                          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                            {options.slice(2).map((o) => {
                              const sel = treatment === o.id;
                              return (
                                <button
                                  key={o.id}
                                  onClick={() => {
                                    setTreatment(o.id);
                                    window.setTimeout(() => goto(1), 180);
                                  }}
                                  className={`group overflow-hidden rounded-2xl border text-left ${choice(sel)}`}
                                >
                                  <span className="block aspect-[16/10] overflow-hidden bg-stone-100">
                                    <img src={o.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                  </span>
                                  <span className="block p-3.5">
                                    <span className="block text-[14.5px] font-medium leading-snug">{t(o.title)}</span>
                                    <span className={`mt-0.5 line-clamp-1 block text-[12.5px] ${sel ? 'text-white/70' : 'text-muted'}`}>{t(o.sub)}</span>
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* 2. Dia — calendário */}
                      {step === 1 && (
                        <div className="mx-auto max-w-[620px]">
                          <div className="flex items-center justify-between">
                            <p className="text-[18px] font-medium first-letter:uppercase">
                              {new Date(view.y, view.m, 1).toLocaleDateString(locale(lang), { month: 'long', year: 'numeric' })}
                            </p>
                            <div className="flex gap-2">
                              <button
                                disabled={!canPrevMonth}
                                onClick={() => shiftMonth(-1)}
                                className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors hover:border-ink/30 disabled:opacity-30"
                                aria-label="Mês anterior"
                              >
                                <IconChevronLeft size={18} stroke={1.6} />
                              </button>
                              <button
                                disabled={!canNextMonth}
                                onClick={() => shiftMonth(1)}
                                className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors hover:border-ink/30 disabled:opacity-30"
                                aria-label="Mês seguinte"
                              >
                                <IconChevronRight size={18} stroke={1.6} />
                              </button>
                            </div>
                          </div>
                          <div className="mt-5 grid grid-cols-7 gap-1.5 text-center sm:gap-2">
                            {weekdays.map((w) => (
                              <span key={w} className="pb-1 text-[11.5px] uppercase tracking-wider text-muted">
                                {w}
                              </span>
                            ))}
                            {monthGrid(view.y, view.m).map((d, i) => {
                              if (!d) return <span key={`e${i}`} />;
                              const ok = isBookable(d);
                              const sel = !!day && sameDay(d, day);
                              const isToday = sameDay(d, t0);
                              return (
                                <button
                                  key={d.toISOString()}
                                  disabled={!ok}
                                  onClick={() => {
                                    setDay(d);
                                    setTime(null);
                                    window.setTimeout(() => goto(2), 180);
                                  }}
                                  aria-label={d.toLocaleDateString(locale(lang), { weekday: 'long', day: 'numeric', month: 'long' })}
                                  className={`relative grid aspect-square place-items-center rounded-xl border text-[16px] tabular-nums sm:text-[18px] disabled:cursor-not-allowed disabled:border-transparent disabled:bg-transparent disabled:text-ink/25 ${choice(sel)}`}
                                >
                                  {d.getDate()}
                                  {isToday && <span className={`absolute bottom-1.5 h-1 w-1 rounded-full ${sel ? 'bg-white' : 'bg-petrol'}`} />}
                                </button>
                              );
                            })}
                          </div>
                          <p className="mt-5 text-[13px] text-muted">
                            {t({ pt: 'Segunda a sexta, 9h–13h e 14h–19h (quinta até às 18h).', en: 'Monday to Friday, 9am–1pm and 2pm–7pm (Thursday until 6pm).' })}
                          </p>
                        </div>
                      )}

                      {/* 3. Hora */}
                      {step === 2 && day && (
                        <div className="mx-auto max-w-[680px]">
                          {slots.length === 0 && <p className="text-muted">{t(tx.booking.noSlots)}</p>}
                          {[
                            { label: tx.booking.morning, list: slots.filter((s) => s < 13 * 60) },
                            { label: tx.booking.afternoon, list: slots.filter((s) => s >= 13 * 60) },
                          ].map(
                            (g) =>
                              g.list.length > 0 && (
                                <div key={g.label.pt} className="mb-8">
                                  <p className="mb-3 text-[12px] uppercase tracking-[0.14em] text-muted">{t(g.label)}</p>
                                  <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                                    {g.list.map((m) => (
                                      <button
                                        key={m}
                                        onClick={() => {
                                          setTime(m);
                                          window.setTimeout(() => goto(3), 180);
                                        }}
                                        className={`rounded-xl border py-4 text-[17px] tabular-nums ${choice(time === m)}`}
                                      >
                                        {fmtTime(m)}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              ),
                          )}
                          <p className="text-[13px] text-muted">{t(tx.booking.hint)}</p>
                        </div>
                      )}

                      {/* 4. Dados */}
                      {step === 3 && (
                        <form
                          id="booking-form"
                          className="mx-auto max-w-[560px] space-y-5"
                          onSubmit={(e) => {
                            e.preventDefault();
                            next();
                          }}
                          noValidate
                        >
                          <Field label={t(tx.booking.name)} error={errors.name}>
                            <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className="input !py-4 !text-[16px]" />
                          </Field>
                          <Field label={t(tx.booking.phone)} error={errors.phone}>
                            <input
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              autoComplete="tel"
                              inputMode="tel"
                              className="input !py-4 !text-[16px]"
                              placeholder="+351"
                            />
                          </Field>
                          <Field label={t(tx.booking.notes)}>
                            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} className="input resize-none !text-[16px]" />
                          </Field>
                          <label className="flex cursor-pointer items-center gap-3 text-[15px]">
                            <span className={`grid h-6 w-6 place-items-center rounded-md border transition-colors ${first ? 'border-petrol bg-petrol text-white' : 'border-ink/25 bg-white'}`}>
                              {first && <IconCheck size={15} stroke={2.4} />}
                            </span>
                            <input type="checkbox" className="sr-only" checked={first} onChange={(e) => setFirst(e.target.checked)} />
                            {t(tx.booking.firstVisit)}
                          </label>
                          <button type="submit" className="hidden" aria-hidden tabIndex={-1} />
                        </form>
                      )}

                      {/* 5. Confirmar */}
                      {step === 4 && opt && day && time !== null && (
                        <div className="mx-auto max-w-[600px]">
                          <dl className="overflow-hidden rounded-2xl border border-line bg-white">
                            {[
                              { I: IconStethoscope, k: tx.booking.summaryTreatment, v: t(opt.title), s: 0 },
                              { I: IconCalendarEvent, k: tx.booking.summaryWhen, v: `${dateLabel} · ${fmtTime(time)}`, s: 1 },
                              { I: IconUser, k: tx.booking.summaryWho, v: `${name} · ${phone}`, s: 3 },
                            ].map(({ I, k, v, s }) => (
                              <div key={k.pt} className="flex items-center gap-4 border-b border-line px-5 py-5 last:border-b-0">
                                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-stone-100 text-petrol">
                                  <I size={20} stroke={1.5} />
                                </span>
                                <div className="min-w-0 flex-1">
                                  <dt className="text-[11.5px] uppercase tracking-[0.14em] text-muted">{t(k)}</dt>
                                  <dd className="mt-0.5 truncate text-[16.5px] first-letter:uppercase">{v}</dd>
                                </div>
                                <button onClick={() => goto(s)} className="shrink-0 text-[13.5px] text-petrol underline-offset-4 hover:underline">
                                  {t(tx.booking.edit)}
                                </button>
                              </div>
                            ))}
                          </dl>
                          {notes.trim() && <p className="mt-4 rounded-xl bg-stone-50 px-5 py-4 text-[14.5px] text-muted">“{notes.trim()}”</p>}
                          <p className="mt-6 flex items-center gap-2 text-[14px] text-muted">
                            <IconBrandWhatsapp size={18} stroke={1.6} className="text-[#25D366]" />
                            {t({
                              pt: 'O pedido segue para o WhatsApp da clínica: +351 929 014 030',
                              en: 'Your request goes to the clinic’s WhatsApp: +351 929 014 030',
                            })}
                          </p>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* barra de ações */}
              {!sent && (
                <div className="flex shrink-0 items-center justify-between gap-3 border-t border-line bg-paper px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-10 sm:py-5">
                  {step > 0 ? (
                    <button onClick={() => goto(step - 1)} className="inline-flex items-center gap-2 text-[14.5px] text-muted transition-colors hover:text-ink">
                      <IconArrowLeft size={17} stroke={1.6} /> {t(tx.booking.back)}
                    </button>
                  ) : (
                    <span className="text-[13px] text-muted">{t({ pt: 'Escolha uma opção', en: 'Choose an option' })}</span>
                  )}
                  {step < 4 ? (
                    <button
                      onClick={next}
                      disabled={!canNext}
                      className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-petrol px-7 text-[15px] font-medium text-white transition-all hover:bg-petrol-700 disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      {t(tx.booking.next)}
                      <IconArrowRight size={17} stroke={1.6} className="transition-transform group-hover:translate-x-1" />
                    </button>
                  ) : (
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => window.setTimeout(() => setSent(true), 500)}
                      className="inline-flex h-12 items-center gap-2.5 rounded-full bg-[#25D366] px-6 text-[15px] font-medium text-white shadow-[0_12px_30px_-10px_rgba(37,211,102,.8)] transition-transform hover:scale-[1.02] sm:h-14 sm:px-8"
                    >
                      <IconBrandWhatsapp size={20} stroke={1.6} />
                      <span className="whitespace-nowrap sm:hidden">{t({ pt: 'Enviar no WhatsApp', en: 'Send on WhatsApp' })}</span>
                      <span className="hidden whitespace-nowrap sm:inline">{t(tx.booking.send)}</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[14px] text-ink/75">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-[13px] text-[#A8443B]">{error}</span>}
    </label>
  );
}

/* =====================================================================
   Secção na página: chamada à ação que abre o modal
   ===================================================================== */
export function Booking() {
  const { t } = useLang();
  const { book } = useBooking();
  const points = [
    { I: IconStethoscope, t: { pt: 'Escolha o tratamento, o dia e a hora', en: 'Pick the treatment, day and time' } },
    { I: IconBrandWhatsapp, t: { pt: 'Pedido enviado pelo WhatsApp da clínica', en: 'Request sent via the clinic’s WhatsApp' } },
    { I: IconCheck, t: { pt: 'A receção confirma consigo, sem compromisso', en: 'Reception confirms with you, no commitment' } },
  ];
  return (
    <section id="marcacao" className="relative bg-ink py-24 text-white sm:py-32">
      <div className="wrap grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="eyebrow !text-white/55">{t(tx.booking.label)}</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-5 text-[2.3rem] font-light leading-[1.05] tracking-tightest sm:text-[3.4rem] lg:text-[4rem]">
              {t({ pt: 'Marque a sua consulta em menos de um minuto.', en: 'Book your visit in under a minute.' })}
            </h2>
          </Reveal>
          <ul className="mt-10 border-t border-white/12">
            {points.map(({ I, t: p }, i) => (
              <Reveal key={i} delay={0.1 + i * 0.06}>
                <li className="flex items-center gap-4 border-b border-white/12 py-4 text-[16px] text-white/85">
                  <I size={19} stroke={1.5} className="text-white/55" />
                  {t(p)}
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.3} className="mt-10 flex flex-wrap items-center gap-5">
            <Button variant="light" size="lg" onClick={() => book()}>
              {t(tx.nav.book)}
            </Button>
            <a href={clinic.phoneHref} className="inline-flex items-center gap-2 text-[15px] text-white/70 hover:text-white">
              <IconPhone size={17} stroke={1.5} /> {clinic.phone}
            </a>
          </Reveal>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <button onClick={() => book()} className="group relative block w-full overflow-hidden rounded-3xl text-left" aria-label={t(tx.nav.book)}>
            <PhotoReveal src="/media/galeria/71-2J9A2931.webp" alt="Receção da Dental House" className="aspect-[4/5] w-full" imgClassName="transition-transform duration-[1.6s] ease-premium group-hover:scale-[1.04]" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute inset-x-5 bottom-5 flex items-center justify-between rounded-2xl bg-white/95 p-4 pl-5 text-ink shadow-float backdrop-blur">
              <div>
                <p className="text-[12px] uppercase tracking-[0.14em] text-muted">{t({ pt: 'Marcação online', en: 'Online booking' })}</p>
                <p className="mt-0.5 text-[15.5px] font-medium">{t({ pt: 'Escolha o seu horário', en: 'Choose your time' })}</p>
              </div>
              <span className="grid h-11 w-11 place-items-center rounded-full bg-petrol text-white transition-transform duration-500 group-hover:translate-x-1">
                <IconArrowRight size={18} stroke={1.6} />
              </span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
