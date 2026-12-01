import { motion } from 'framer-motion';
import { team } from '../data/clinic';
import { tx, useLang } from '../i18n';
import { Reveal, SplitWords, ease } from '../components/ui';
import { AutoVideo } from './FeatureVideo';

const initials = (name: string) =>
  name
    .replace(/^(Dra?\.)\s/, '')
    .split(' ')
    .filter(Boolean)
    .map((p) => p[0])
    .slice(0, 2)
    .join('');

export function Team() {
  const { t } = useLang();
  return (
    <section id="equipa" className="relative px-3 sm:px-5">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] bg-sand-100 py-20 sm:rounded-5xl sm:py-28">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <div className="flex flex-col">
              <Reveal>
                <span className="tag">{t(tx.team.tag)}</span>
              </Reveal>
              <SplitWords as="h2" text={t(tx.team.title)} className="h2 mt-6" />
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-md text-[16px] leading-relaxed text-muted">{t(tx.team.text)}</p>
              </Reveal>

              <Reveal delay={0.2} className="mt-10 flex items-end gap-5">
                <AutoVideo
                  src="/media/videos/equipa-perguntas-dentistas.mp4"
                  poster="/media/videos/equipa-perguntas-dentistas-poster.webp"
                  label={t(tx.team.video)}
                  className="aspect-[9/16] w-[200px] shrink-0 rounded-[1.8rem] shadow-lift sm:w-[230px]"
                />
                <p className="pb-4 font-display text-xl italic leading-snug text-petrol-500">
                  {t(tx.team.video)} <span aria-hidden>↙</span>
                </p>
              </Reveal>
            </div>

            <motion.figure
              initial={{ clipPath: 'inset(12% 12% 12% 12% round 2rem)', opacity: 0.4 }}
              whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 2rem)', opacity: 1 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ duration: 1.4, ease }}
              className="relative overflow-hidden rounded-4xl"
            >
              <img
                src="/media/equipa/equipa-grupo.webp"
                alt="Equipa da Dental House"
                loading="lazy"
                className="aspect-[4/3.3] h-full w-full object-cover object-bottom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
              <figcaption className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                <span className="font-display text-2xl">Dental House</span>
                <span className="rounded-full bg-white/20 px-3 py-1 text-[12px] font-semibold backdrop-blur">Coimbra · {team.length}</span>
              </figcaption>
            </motion.figure>
          </div>

          <ul className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {team.map((m, i) => (
              <motion.li
                key={m.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-5%' }}
                transition={{ duration: 0.8, ease, delay: (i % 5) * 0.07 }}
                className="group"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-white shadow-soft">
                  {m.photo ? (
                    <img
                      src={m.photo}
                      alt={m.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
                    />
                  ) : (
                    <div className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_20%,#24706B,#123E3C_60%,#0B2524)]">
                      <span className="font-display text-5xl font-light italic text-sand-100/90">{initials(m.name)}</span>
                      <img src="/media/marca/logo-light.svg" alt="" className="absolute bottom-4 h-5 opacity-40" />
                    </div>
                  )}
                  {m.founder && (
                    <span className="absolute left-3 top-3 rounded-full bg-gold/90 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-ink">
                      {t({ pt: m.name.startsWith('Dra') ? 'Cofundadora' : 'Cofundador', en: 'Co-founder' })}
                    </span>
                  )}
                </div>
                <p className="mt-3 text-[15px] font-bold leading-tight tracking-tight">{m.name}</p>
                <p className="text-[13px] text-muted">{t(m.role).split(' · ')[0]}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
