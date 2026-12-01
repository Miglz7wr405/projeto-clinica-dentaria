import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState, type PointerEvent as RPointerEvent } from 'react';
import { createPortal } from 'react-dom';
import {
  IconMaximize,
  IconPlayerPauseFilled,
  IconPlayerPlayFilled,
  IconVolume,
  IconVolumeOff,
  IconX,
} from '@tabler/icons-react';
import { ease } from './ui';

const fmt = (s: number) => {
  if (!isFinite(s)) return '0:00';
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
};

export type VideoSource = { src: string; poster: string; title: string; subtitle?: string; duration?: string };

/* ---------------- Modo cinema ---------------- */
function Lightbox({ video, onClose }: { video: VideoSource; onClose: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [t, setT] = useState(0);
  const [d, setD] = useState(0);
  const [idle, setIdle] = useState(false);
  const idleTimer = useRef<number>();

  const poke = useCallback(() => {
    setIdle(false);
    window.clearTimeout(idleTimer.current);
    idleTimer.current = window.setTimeout(() => setIdle(true), 2600);
  }, []);

  const toggle = useCallback(() => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }, []);

  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const v = ref.current;
    v?.play().catch(() => {
      // se o browser bloquear o som, começa sem som
      if (v) {
        v.muted = true;
        setMuted(true);
        v.play().catch(() => {});
      }
    });
    poke();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeRef.current();
      if (e.key === ' ') {
        e.preventDefault();
        toggle();
      }
      if (e.key === 'm') setMuted((m) => !m);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(idleTimer.current);
    };
  }, [poke, toggle]);

  const seek = (e: RPointerEvent) => {
    const r = barRef.current!.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    if (ref.current && d) ref.current.currentTime = p * d;
  };

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#070a09]/95 backdrop-blur-xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      onClick={onClose}
      onMouseMove={poke}
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
    >
      <div className={`absolute inset-x-0 top-0 flex items-start justify-between p-5 transition-opacity duration-500 sm:p-8 ${idle && playing ? 'opacity-0' : 'opacity-100'}`}>
        <div className="text-white">
          <p className="text-[15px] font-medium">{video.title}</p>
          {video.subtitle && <p className="mt-0.5 text-[13px] text-white/55">{video.subtitle}</p>}
        </div>
        <button
          onClick={onClose}
          className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white transition-colors hover:bg-white hover:text-ink"
          aria-label="Fechar"
        >
          <IconX size={20} stroke={1.5} />
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.6, ease }}
        onClick={(e) => e.stopPropagation()}
        className="relative h-[min(82svh,860px)] aspect-[9/16] max-w-[92vw] overflow-hidden rounded-2xl bg-black shadow-[0_40px_120px_-20px_rgba(0,0,0,.8)]"
      >
        <video
          ref={ref}
          src={video.src}
          poster={video.poster}
          playsInline
          muted={muted}
          className="h-full w-full object-cover"
          onClick={toggle}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setD(e.currentTarget.duration)}
          onEnded={() => setPlaying(false)}
        />

        <AnimatePresence>
          {!playing && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              onClick={toggle}
              className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-ink"
              aria-label="Reproduzir"
            >
              <IconPlayerPlayFilled size={26} className="translate-x-[2px]" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* barra de controlos */}
        <div
          className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-4 pb-4 pt-16 transition-opacity duration-500 ${
            idle && playing ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div
            ref={barRef}
            className="group/bar relative flex h-5 cursor-pointer items-center"
            onPointerDown={(e) => {
              (e.target as Element).setPointerCapture?.(e.pointerId);
              seek(e);
            }}
            onPointerMove={(e) => e.buttons === 1 && seek(e)}
            role="slider"
            aria-label="Progresso"
            aria-valuemin={0}
            aria-valuemax={Math.round(d)}
            aria-valuenow={Math.round(t)}
          >
            <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/25 transition-[height] duration-300 group-hover/bar:h-[5px]">
              <div className="h-full bg-white" style={{ width: `${d ? (t / d) * 100 : 0}%` }} />
            </div>
            <div
              className="absolute h-3.5 w-3.5 -translate-x-1/2 scale-0 rounded-full bg-white shadow transition-transform duration-300 group-hover/bar:scale-100"
              style={{ left: `${d ? (t / d) * 100 : 0}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-white">
            <div className="flex items-center gap-1">
              <button onClick={toggle} className="grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-white/15" aria-label={playing ? 'Pausa' : 'Reproduzir'}>
                {playing ? <IconPlayerPauseFilled size={18} /> : <IconPlayerPlayFilled size={18} />}
              </button>
              <button onClick={() => setMuted((m) => !m)} className="grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-white/15" aria-label={muted ? 'Ativar som' : 'Sem som'}>
                {muted ? <IconVolumeOff size={19} stroke={1.6} /> : <IconVolume size={19} stroke={1.6} />}
              </button>
              <span className="ml-1 text-[12.5px] tabular-nums text-white/80">
                {fmt(t)} <span className="text-white/40">/ {fmt(d)}</span>
              </span>
            </div>
            <button
              onClick={() => ref.current?.requestFullscreen?.().catch(() => {})}
              className="grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-white/15"
              aria-label="Ecrã inteiro"
            >
              <IconMaximize size={18} stroke={1.6} />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ---------------- Cartão de vídeo (pré-visualização) ---------------- */
export function VideoCard({
  video,
  className = '',
  compact = false,
}: {
  video: VideoSource;
  className?: string;
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { margin: '-15% 0px -15% 0px' });
  const reduce = useReducedMotion();

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (inView && !reduce && !open) v.play().catch(() => {});
    else v.pause();
  }, [inView, reduce, open]);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={`group relative block overflow-hidden bg-ink text-left ${className}`}
        aria-label={`${video.title} — ver vídeo`}
      >
        <video
          ref={ref}
          src={video.src}
          poster={video.poster}
          muted
          loop
          playsInline
          preload="none"
          className="h-full w-full object-cover transition-transform duration-[1.6s] ease-premium group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/10 transition-opacity duration-500 group-hover:opacity-90" />

        <span
          className={`absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-ink shadow-float transition-transform duration-500 ease-premium group-hover:scale-110 ${
            compact ? 'h-12 w-12' : 'h-[72px] w-[72px]'
          }`}
        >
          <span className="absolute inset-[-8px] rounded-full border border-white/40 transition-all duration-700 group-hover:inset-[-14px] group-hover:opacity-0" />
          <IconPlayerPlayFilled size={compact ? 16 : 22} className="translate-x-[2px]" />
        </span>

        <span className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 text-white ${compact ? 'p-3' : 'p-5'}`}>
          <span>
            <span className={`block font-medium leading-tight ${compact ? 'text-[13px]' : 'text-[15px]'}`}>{video.title}</span>
            {video.subtitle && !compact && <span className="mt-1 block text-[12.5px] text-white/65">{video.subtitle}</span>}
          </span>
          {video.duration && (
            <span className="shrink-0 rounded-full bg-white/15 px-2.5 py-1 text-[11.5px] font-medium tabular-nums backdrop-blur-md">{video.duration}</span>
          )}
        </span>
      </button>
      {typeof document !== 'undefined' &&
        createPortal(<AnimatePresence>{open && <Lightbox video={video} onClose={() => setOpen(false)} />}</AnimatePresence>, document.body)}
    </>
  );
}

export const videos = {
  gbt: {
    src: '/media/videos/video-destaque.mp4',
    poster: '/media/videos/video-destaque-poster.webp',
    title: 'Higiene Oral GBT',
    subtitle: 'Dental House · Coimbra',
    duration: '1:30',
  },
  team: {
    src: '/media/videos/equipa-perguntas-dentistas.mp4',
    poster: '/media/videos/equipa-perguntas-dentistas-poster.webp',
    title: 'Conheça os nossos médicos',
    subtitle: 'Dental House · Coimbra',
    duration: '1:10',
  },
} satisfies Record<string, VideoSource>;
