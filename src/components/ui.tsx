import { animate, motion, useInView, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { IconArrowRight } from '@tabler/icons-react';

export const ease = [0.22, 1, 0.36, 1] as const;

/* ---------- Entrada suave ---------- */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  ...rest
}: { children: ReactNode; delay?: number; y?: number; className?: string } & HTMLMotionProps<'div'>) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 1, ease, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Fotografia que se revela (máscara) ---------- */
export function PhotoReveal({
  src,
  alt,
  className = '',
  imgClassName = '',
  delay = 0,
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  delay?: number;
  eager?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`${/\babsolute\b/.test(className) ? '' : 'relative'} overflow-hidden ${className}`}
      initial={reduce ? { opacity: 0 } : { clipPath: 'inset(8% 8% 8% 8%)', opacity: 0 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.4, ease, delay }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover ${imgClassName}`}
        initial={reduce ? false : { scale: 1.15 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        transition={{ duration: 1.8, ease, delay }}
      />
    </motion.div>
  );
}

/* ---------- Cabeçalho de secção ---------- */
export function SectionHead({
  label,
  title,
  text,
  light = false,
  center = false,
  className = '',
}: {
  label: string;
  title: string;
  text?: string;
  light?: boolean;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      <Reveal>
        <p className={`eyebrow ${center ? 'justify-center' : ''} ${light ? '!text-white/60' : ''}`}>{label}</p>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className={`h2 mt-5 ${light ? 'text-white' : 'text-ink'}`}>{title}</h2>
      </Reveal>
      {text && (
        <Reveal delay={0.12}>
          <p className={`lead mt-5 ${center ? 'mx-auto' : ''} max-w-xl ${light ? '!text-white/65' : ''}`}>{text}</p>
        </Reveal>
      )}
    </div>
  );
}

/* ---------- Contador ---------- */
export function Counter({ to, decimals = 0, suffix = '', className }: { to: number; decimals?: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 2, ease, onUpdate: setVal });
    return () => c.stop();
  }, [inView, to]);
  const out = decimals ? val.toFixed(decimals).replace('.', ',') : Math.round(val).toLocaleString('pt-PT').replace(/ /g, ' ');
  return (
    <span ref={ref} className={`tabular-nums ${className ?? ''}`}>
      {out}
      {suffix}
    </span>
  );
}

/* ---------- Botão ---------- */
type BtnProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'light' | 'outline' | 'outlineLight';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  arrow?: boolean;
  target?: string;
  type?: 'button' | 'submit';
  icon?: ReactNode;
};

export function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  arrow = true,
  target,
  type = 'button',
  icon,
}: BtnProps) {
  const v = {
    primary: 'bg-petrol text-white before:bg-petrol-700',
    light: 'bg-white text-ink before:bg-stone-100',
    outline: 'border border-ink/15 text-ink before:bg-ink/[0.04]',
    outlineLight: 'border border-white/30 text-white before:bg-white/10',
  }[variant];
  const s = { sm: 'h-10 px-4 text-[13.5px] gap-2', md: 'h-12 px-6 text-[14.5px] gap-2.5', lg: 'h-14 px-7 text-[15px] gap-3' }[size];
  const cls = `group relative isolate inline-flex items-center justify-center overflow-hidden rounded-full font-medium tracking-[-0.005em] transition-transform duration-300 active:scale-[0.98] before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:rounded-full before:transition-transform before:duration-500 before:ease-premium hover:before:scale-y-100 ${v} ${s} ${className}`;
  const inner = (
    <>
      {icon}
      <span className="whitespace-nowrap">{children}</span>
      {arrow && <IconArrowRight size={17} stroke={1.6} className="transition-transform duration-500 ease-premium group-hover:translate-x-1" />}
    </>
  );
  if (href)
    return (
      <a href={href} target={target} rel={target ? 'noopener noreferrer' : undefined} onClick={onClick} className={cls}>
        {inner}
      </a>
    );
  return (
    <button type={type} onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}

/* ---------- Logótipo oficial ---------- */
export function Logo({ white = false, className = 'h-9' }: { white?: boolean; className?: string }) {
  return (
    <img
      src={white ? '/media/marca/logo-white.svg' : '/media/marca/logo.svg'}
      alt="Dental House — Clínica de Medicina Dentária"
      width={604}
      height={139}
      className={`w-auto ${className}`}
    />
  );
}

/* ---------- Marcas ---------- */
export const GoogleG = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <path fill="#4285F4" d="M22.5 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.9a5.04 5.04 0 0 1-2.2 3.3v2.75h3.56c2.08-1.92 3.24-4.74 3.24-8.06z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.77c-.98.66-2.24 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A11 11 0 0 0 2.18 7.06L5.84 9.9C6.71 7.3 9.14 5.38 12 5.38z" />
  </svg>
);

export function Stars({ size = 14, className = '' }: { size?: number; className?: string }) {
  return (
    <span className={`inline-flex gap-[2px] text-gold ${className}`} aria-label="5 estrelas">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" aria-hidden>
          <path fill="currentColor" d="M12 2.8l2.75 5.6 6.15.9-4.45 4.33 1.05 6.12L12 16.87l-5.5 2.88 1.05-6.12L3.1 9.3l6.15-.9L12 2.8z" />
        </svg>
      ))}
    </span>
  );
}
