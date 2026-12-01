import { tx, useLang } from '../i18n';
import { PhotoReveal, Reveal } from '../components/ui';

export function About() {
  const { t } = useLang();
  return (
    <section id="clinica" className="relative py-24 sm:py-32 lg:py-40">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">{t(tx.about.label)}</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="mt-6 max-w-[62rem] text-[1.9rem] font-light leading-[1.18] tracking-tighter2 sm:text-[2.6rem] lg:text-[3.1rem]">
            {t(tx.about.title)}
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-14 lg:mt-24 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="lead">{t(tx.about.p1)}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="lead mt-5">{t(tx.about.p2)}</p>
            </Reveal>

            <dl className="mt-12 grid grid-cols-1 border-t border-line sm:grid-cols-2">
              {tx.facts.map((f, i) => (
                <Reveal key={i} delay={0.05 * i} className={`border-b border-line py-5 ${i % 2 === 0 ? 'sm:pr-6' : 'sm:border-l sm:pl-6'}`}>
                  <dt className="text-[12px] font-medium uppercase tracking-[0.14em] text-muted">{t(f.k)}</dt>
                  <dd className="mt-1.5 text-[15px] leading-snug text-ink">{t(f.v)}</dd>
                </Reveal>
              ))}
            </dl>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-6 lg:col-start-7">
            {[
              { src: '/media/equipa/paula-clemente.webp', name: 'Dra. Paula Clemente', off: '' },
              { src: '/media/equipa/rodrigo-gouveia.webp', name: 'Dr. Rodrigo Gouveia', off: 'mt-16 sm:mt-24' },
            ].map((p, i) => (
              <figure key={p.name} className={p.off}>
                <PhotoReveal src={p.src} alt={p.name} delay={i * 0.12} className="aspect-[4/5] rounded-2xl bg-stone-100" imgClassName="object-top" />
                <figcaption className="mt-4">
                  <p className="text-[15.5px] font-medium tracking-[-0.01em]">{p.name}</p>
                  <p className="mt-0.5 text-[13px] text-muted">
                    {t(tx.about.founders)} · {t({ pt: 'Médicos Dentistas', en: 'Dentists' })}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Gallery() {
  const { t } = useLang();
  const c = tx.gallery.captions;
  const tile = (src: string, cap: { pt: string; en: string }, cls: string, delay = 0) => (
    <figure className={`group relative overflow-hidden rounded-2xl bg-stone-100 ${cls}`}>
      <PhotoReveal
        src={src}
        alt={t(cap)}
        delay={delay}
        className="absolute inset-0"
        imgClassName="transition-transform duration-[1.6s] ease-premium group-hover:scale-[1.04]"
      />
      <figcaption className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-[12px] font-medium text-ink backdrop-blur">
        {t(cap)}
      </figcaption>
    </figure>
  );
  return (
    <section className="relative pb-24 sm:pb-32">
      <div className="wrap">
        <div className="mb-12 max-w-2xl">
          <Reveal>
            <p className="eyebrow">{t(tx.gallery.label)}</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="h2 mt-5">{t(tx.gallery.title)}</h2>
          </Reveal>
        </div>

        <div className="grid grid-flow-dense auto-rows-[170px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-4 lg:grid-cols-12 lg:auto-rows-[250px]">
          {tile('/media/galeria/18-2J9A2766.webp', c.reception, 'col-span-2 row-span-2 lg:col-span-7')}
          {tile('/media/galeria/117-2J9A3304.webp', c.room, 'col-span-1 lg:col-span-5', 0.08)}
          {tile('/media/galeria/5-2J9A2559.webp', c.imaging, 'col-span-1 row-span-2 lg:col-span-2', 0.12)}
          {tile('/media/galeria/19-2J9A2767.webp', c.lounge, 'col-span-1 lg:col-span-3', 0.16)}
          {tile('/media/galeria/97-2J9A3085.webp', c.care, 'col-span-1 lg:col-span-4', 0.1)}
          {tile('/media/galeria/2-DJI_0629.webp', c.city, 'col-span-2 lg:col-span-3', 0.14)}
          {tile('/media/galeria/136-2J9A3346.webp', { pt: 'Scanner intraoral', en: 'Intraoral scanner' }, 'col-span-1 lg:col-span-3', 0.18)}
        </div>
      </div>
    </section>
  );
}
