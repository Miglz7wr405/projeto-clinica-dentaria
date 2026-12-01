import { motion } from 'framer-motion';
import { team } from '../data/clinic';
import { tx, useLang } from '../i18n';
import { PhotoReveal, Reveal, ease } from '../components/ui';
import { VideoCard, videos } from '../components/Video';

export function Team() {
  const { t } = useLang();
  return (
    <section id="equipa" className="relative bg-stone-50 py-24 sm:py-32">
      <div className="wrap">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow">{t(tx.team.label)}</p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="h2 mt-5">{t(tx.team.title)}</h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <p className="lead">{t(tx.team.text)}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
          <PhotoReveal
            src="/media/galeria/66-2J9A2914.webp"
            alt="Equipa da Dental House"
            className="aspect-[3/2] rounded-2xl bg-stone-100 lg:col-span-8 lg:aspect-auto lg:h-[560px]"
            imgClassName="object-[center_35%]"
          />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 1.1, ease, delay: 0.15 }}
            className="lg:col-span-4"
          >
            <VideoCard video={videos.team} className="aspect-[4/5] w-full rounded-2xl lg:aspect-auto lg:h-[560px]" />
          </motion.div>
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5">
          {team.map((m, i) => (
            <motion.li
              key={m.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5%' }}
              transition={{ duration: 0.9, ease, delay: (i % 5) * 0.06 }}
              className="group"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-stone-100">
                <img
                  src={m.photo}
                  alt={m.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top grayscale-[20%] transition-all duration-[1.2s] ease-premium group-hover:scale-[1.04] group-hover:grayscale-0"
                />
              </div>
              <p className="mt-4 text-[15px] font-medium tracking-[-0.01em]">{m.name}</p>
              <p className="mt-0.5 text-[13px] text-muted">
                {t(m.role)}
                {m.founder && ` · ${t(m.name.startsWith('Dra') ? { pt: 'Fundadora', en: 'Founder' } : { pt: 'Fundador', en: 'Founder' })}`}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
