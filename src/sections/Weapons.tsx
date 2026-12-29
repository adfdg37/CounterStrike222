import SectionWrapper, { FadeIn } from '@/components/SectionWrapper';
import { WEAPONS } from '@/data/weapons';

export default function Weapons() {
  return (
    <SectionWrapper id="weapons">
      <FadeIn className="text-center">
        <p className="section-kicker">Арсенал</p>
        <h2 className="section-heading mt-3">Оружие, решающее исход</h2>
      </FadeIn>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {WEAPONS.map((weapon, index) => (
          <FadeIn key={weapon.name} delay={index * 0.1}>
            <article className="glass-card group flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-2 hover:border-ice/40 hover:shadow-[0_16px_48px_rgba(56,189,248,0.15)]">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-heading text-2xl font-semibold uppercase tracking-[0.1em] text-white">
                  {weapon.name}
                </h3>
                <span className="rounded-md border border-accent/30 bg-accent/10 px-2 py-0.5 font-heading text-xs font-medium uppercase tracking-wider text-accent-soft">
                  {weapon.price}
                </span>
              </div>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.2em] text-slate-500">{weapon.type}</p>

              <dl className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-slate-400">Урон</dt>
                  <dd className="font-heading font-medium uppercase tracking-wider text-white">{weapon.damage}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-slate-400">Скорострельность</dt>
                  <dd className="font-heading font-medium uppercase tracking-wider text-white">{weapon.fireRate}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-slate-400">Магазин</dt>
                  <dd className="font-heading font-medium uppercase tracking-wider text-white">{weapon.magazine}</dd>
                </div>
              </dl>

              <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-slate-400">
                {weapon.note}
              </p>
            </article>
          </FadeIn>
        ))}
      </div>
    </SectionWrapper>
  );
}
