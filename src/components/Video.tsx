import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState, type PointerEvent as RPointerEvent } from 'react';
import {
  IconMaximize,
  IconPlayerPauseFilled,
  IconPlayerPlayFilled,
  IconVolume,
  IconVolumeOff,
} from '@tabler/icons-react';
import { scrollToId } from './booking-store';

const fmt = (s: number) => {
  if (!isFinite(s)) return '0:00';
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
};

export type VideoSource = { src: string; poster: string; title: string; subtitle?: string; duration?: string };

// eventos para garantir que só toca um vídeo com som de cada vez
const PLAYING = 'dh-video-playing';
const REQUEST = 'dh-video-request';

function PlayBadge({ compact }: { compact?: boolean }) {
  return (
    <span
      className={`absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-ink shadow-float transition-transform duration-500 ease-premium group-hover:scale-110 ${
        compact ? 'h-12 w-12' : 'h-[72px] w-[72px]'
      }`}
    >
      <span className="absolute inset-[-8px] rounded-full border border-white/40 transition-all duration-700 group-hover:inset-[-14px] group-hover:opacity-0" />
      <IconPlayerPlayFilled size={compact ? 16 : 22} className="translate-x-[2px]" />
    </span>
  );
}

/* ---------- Mini-cartão (capa): leva ao vídeo principal e começa a tocá-lo lá ---------- */
function CompactCard({ video, className }: { video: VideoSource; className: string }) {
  const reduce = useReducedMotion();
  return (
    <button
      onClick={() => {
        scrollToId('destaque');
        window.setTimeout(() => window.dispatchEvent(new CustomEvent(REQUEST, { detail: video.src })), 1300);
      }}
      className={`group relative block overflow-hidden bg-ink text-left ${className}`}
      aria-label={`${video.title} — ver vídeo`}
    >
      <video
        src="/media/videos/hero-loop.mp4"
        poster={video.poster}
        muted
        loop
        playsInline
        autoPlay={!reduce}
        className="h-full w-full object-cover transition-transform duration-[1.6s] ease-premium group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/10" />
      <PlayBadge compact />
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 text-white">
        <span className="text-[12.5px] font-medium leading-tight">{video.title}</span>
        {video.duration && <span className="shrink-0 rounded-full bg-white/15 px-2 py-0.5 text-[11px] tabular-nums backdrop-blur-md">{video.duration}</span>}
      </span>
    </button>
  );
}

/* ---------- Leitor inline ---------- */
function InlinePlayer({ video, className }: { video: VideoSource; className: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLVideoElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapRef, { margin: '-15% 0px -15% 0px' });
  const reduce = useReducedMotion();
  const [active, setActive] = useState(false); // false = pré-visualização sem som
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [t, setT] = useState(0);
  const [d, setD] = useState(0);
  const [idle, setIdle] = useState(false);
  const idleTimer = useRef<number>();

  const poke = useCallback(() => {
    setIdle(false);
    window.clearTimeout(idleTimer.current);
    idleTimer.current = window.setTimeout(() => setIdle(true), 2500);
  }, []);

  const start = useCallback(() => {
    const v = ref.current;
    if (!v) return;
    setActive(true);
    setMuted(false);
    v.loop = false;
    v.muted = false;
    v.currentTime = 0;
    v.play().catch(() => {
      v.muted = true;
      setMuted(true);
      v.play().catch(() => {});
    });
    window.dispatchEvent(new CustomEvent(PLAYING, { detail: video.src }));
    poke();
  }, [poke, video.src]);

  const toggle = useCallback(() => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      window.dispatchEvent(new CustomEvent(PLAYING, { detail: video.src }));
    } else v.pause();
    poke();
  }, [poke, video.src]);

  // pré-visualização: toca sem som quando aparece; o leitor ativo pausa ao sair do ecrã
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (!active) {
      if (inView && !reduce) v.play().catch(() => {});
      else v.pause();
    } else if (!inView && !v.paused) v.pause();
  }, [inView, reduce, active]);

  // outro vídeo começou → este pausa; pedido vindo do mini-cartão da capa → começa
  useEffect(() => {
    const onPlaying = (e: Event) => {
      if ((e as CustomEvent).detail !== video.src && active) ref.current?.pause();
    };
    const onRequest = (e: Event) => {
      if ((e as CustomEvent).detail === video.src) start();
    };
    window.addEventListener(PLAYING, onPlaying);
    window.addEventListener(REQUEST, onRequest);
    return () => {
      window.removeEventListener(PLAYING, onPlaying);
      window.removeEventListener(REQUEST, onRequest);
    };
  }, [active, start, video.src]);

  useEffect(() => () => window.clearTimeout(idleTimer.current), []);

  // o React não atualiza `muted` de forma fiável depois de montar: aplicar diretamente
  useEffect(() => {
    if (ref.current) ref.current.muted = !active || muted;
  }, [active, muted]);

  const backToPreview = () => {
    const v = ref.current;
    setActive(false);
    setPlaying(false);
    if (v) {
      v.muted = true;
      v.loop = true;
      v.currentTime = 0;
      if (inView && !reduce) v.play().catch(() => {});
    }
  };

  const seek = (e: RPointerEvent) => {
    const r = barRef.current!.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    if (ref.current && d) ref.current.currentTime = p * d;
    poke();
  };

  const hideUi = active && playing && idle;

  return (
    <div
      ref={wrapRef}
      className={`group relative overflow-hidden bg-ink ${active ? '' : 'cursor-pointer'} ${className}`}
      onMouseMove={active ? poke : undefined}
      onClick={active ? undefined : start}
      role={active ? undefined : 'button'}
      tabIndex={active ? undefined : 0}
      onKeyDown={(e) => {
        if (!active && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          start();
        }
      }}
      aria-label={active ? undefined : `${video.title} — reproduzir vídeo`}
    >
      <video
        ref={ref}
        src={video.src}
        poster={video.poster}
        muted={!active || muted}
        loop={!active}
        playsInline
        preload="none"
        className={`h-full w-full object-cover transition-transform duration-[1.6s] ease-premium ${active ? '' : 'group-hover:scale-[1.04]'}`}
        onClick={active ? toggle : undefined}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setD(e.currentTarget.duration)}
        onEnded={() => active && backToPreview()}
      />

      {/* estado de pré-visualização */}
      <AnimatePresence>
        {!active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/10" />
            <PlayBadge />
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
              <span>
                <span className="block text-[15px] font-medium leading-tight">{video.title}</span>
                {video.subtitle && <span className="mt-1 block text-[12.5px] text-white/65">{video.subtitle}</span>}
              </span>
              {video.duration && (
                <span className="shrink-0 rounded-full bg-white/15 px-2.5 py-1 text-[11.5px] font-medium tabular-nums backdrop-blur-md">{video.duration}</span>
              )}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* em pausa: botão grande de retomar */}
      <AnimatePresence>
        {active && !playing && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.3 }}
            onClick={toggle}
            className="absolute left-1/2 top-1/2 grid h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-ink shadow-float"
            aria-label="Reproduzir"
          >
            <IconPlayerPlayFilled size={22} className="translate-x-[2px]" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* controlos */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: hideUi ? 0 : 1, y: hideUi ? 6 : 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-4 pb-3 pt-14"
            onPointerDown={poke}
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
            <div className="mt-1.5 flex items-center justify-between text-white">
              <div className="flex items-center gap-0.5">
                <button onClick={toggle} className="grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-white/15" aria-label={playing ? 'Pausa' : 'Reproduzir'}>
                  {playing ? <IconPlayerPauseFilled size={18} /> : <IconPlayerPlayFilled size={18} />}
                </button>
                <button
                  onClick={() => {
                    setMuted((m) => !m);
                    poke();
                  }}
                  className="grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-white/15"
                  aria-label={muted ? 'Ativar som' : 'Sem som'}
                >
                  {muted ? <IconVolumeOff size={19} stroke={1.6} /> : <IconVolume size={19} stroke={1.6} />}
                </button>
                <span className="ml-1 text-[12.5px] tabular-nums text-white/85">
                  {fmt(t)} <span className="text-white/45">/ {fmt(d)}</span>
                </span>
              </div>
              <button
                onClick={() => {
                  const el = ref.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
                  if (!el) return;
                  if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
                  else el.webkitEnterFullscreen?.();
                }}
                className="grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-white/15"
                aria-label="Ecrã inteiro"
              >
                <IconMaximize size={18} stroke={1.6} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function VideoCard({ video, className = '', compact = false }: { video: VideoSource; className?: string; compact?: boolean }) {
  return compact ? <CompactCard video={video} className={className} /> : <InlinePlayer video={video} className={className} />;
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
