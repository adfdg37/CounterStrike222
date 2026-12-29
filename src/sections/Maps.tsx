import SectionWrapper, { FadeIn } from '@/components/SectionWrapper';
import { GAME_MAPS } from '@/data/maps';

export default function Maps() {
  return (
    <SectionWrapper id="maps">
      <FadeIn className="text-center">
        <p className="section-kicker">Карты</p>
        <h2 className="section-heading mt-3">Легендарные площадки</h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          Четыре карты, на которых выросло не одно поколение киберспортсменов. Наведите курсор,
          чтобы узнать подробности.
        </p>
      </FadeIn>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {GAME_MAPS.map((map, index) => (
          <FadeIn key={map.name} delay={index * 0.1}>
            <article className="group relative h-72 overflow-hidden rounded-2xl border border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.35)] sm:h-80">
              <img
                src={map.image}
                alt={map.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-graphite-950 via-graphite-950/40 to-transparent transition-opacity duration-500 group-hover:from-graphite-950/95 group-hover:via-graphite-950/60" />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <h3 className="font-heading text-2xl font-semibold uppercase tracking-[0.15em] text-white sm:text-3xl">
                  {map.name}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300 opacity-100 transition-all duration-500 sm:translate-y-3 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                  {map.description}
                </p>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </SectionWrapper>
  );
}
