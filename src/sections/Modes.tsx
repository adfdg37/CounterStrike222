import { Trophy, Medal, Zap } from 'lucide-react';
import SectionWrapper, { FadeIn } from '@/components/SectionWrapper';
import { GAME_MODES, type GameMode } from '@/data/modes';

const ICONS: Record<GameMode['icon'], typeof Trophy> = {
  trophy: Trophy,
  medal: Medal,
  zap: Zap,
};

export default function Modes() {
  return (
    <SectionWrapper id="modes">
      <FadeIn className="text-center">
        <p className="section-kicker">Режимы игры</p>
        <h2 className="section-heading mt-3">Выбери свой формат боя</h2>
      </FadeIn>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {GAME_MODES.map((mode, index) => {
          const Icon = ICONS[mode.icon];
          return (
            <FadeIn key={mode.title} delay={index * 0.12}>
              <article className="glass-card group h-full p-7 transition-all duration-300 hover:-translate-y-2 hover:border-accent/40 hover:shadow-[0_16px_48px_rgba(249,115,22,0.15)]">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-heading text-xl font-semibold uppercase tracking-[0.12em] text-white">
                  {mode.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{mode.description}</p>
                <ul className="mt-5 space-y-2 border-t border-white/10 pt-5">
                  {mode.details.map((detail) => (
                    <li key={detail} className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.1em] text-slate-400">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ice" aria-hidden="true" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </article>
            </FadeIn>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
