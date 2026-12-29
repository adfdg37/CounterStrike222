import { Sparkles, ShieldCheck, Trophy } from 'lucide-react';
import SectionWrapper, { FadeIn } from '@/components/SectionWrapper';
import esportsImage from '@/assets/images/esports.jpg';

const REASONS = [
  {
    icon: Sparkles,
    title: 'Обновлённая графика Source 2',
    text: 'Новый движок приносит честное освещение и отражения: тени и блики стали частью геймплея, а не просто картинки. Каждый дым, вспышка и фантомные силуэты в нём просчитываются физически.',
  },
  {
    icon: ShieldCheck,
    title: 'Честный античит (VAC Live)',
    text: 'VAC Live останавливает матч, как только обнаружен читер, и защищает рейтинг честных игроков. Обновления системы выходят постоянно — игра остаётся состязанием скилла, а не софта.',
  },
  {
    icon: Trophy,
    title: 'Киберспорт мирового уровня',
    text: 'Мейджоры собирают миллионы зрителей, а призовые фонды исчисляются миллионами долларов. От открытых квалификаций до сцены финала — путь наверх открыт каждому.',
  },
];

export default function Why() {
  return (
    <SectionWrapper id="why">
      <FadeIn className="text-center">
        <p className="section-kicker">Почему CS2</p>
        <h2 className="section-heading mt-3">Больше, чем шутер</h2>
      </FadeIn>

      <FadeIn delay={0.1}>
        <div className="group relative mt-12 overflow-hidden rounded-2xl border border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.35)]">
          <img
            src={esportsImage}
            alt="Команда киберспортсменов на турнире по Counter-Strike"
            loading="lazy"
            className="h-64 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 sm:h-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-graphite-950/90 via-graphite-950/50 to-transparent" />
          <div className="absolute inset-0 flex items-center">
            <p className="max-w-md p-8 font-heading text-2xl font-semibold uppercase leading-snug tracking-wide text-white sm:p-12 sm:text-3xl">
              Путь от паблика до сцены мейджора начинается с первого раунда
            </p>
          </div>
        </div>
      </FadeIn>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {REASONS.map((reason, index) => (
          <FadeIn key={reason.title} delay={0.1 + index * 0.12}>
            <article className="glass-card group h-full p-7 transition-all duration-300 hover:-translate-y-2 hover:border-white/20 hover:shadow-[0_16px_48px_rgba(0,0,0,0.5)]">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ice/15 text-ice transition-colors duration-300 group-hover:bg-ice group-hover:text-graphite-950">
                <reason.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-heading text-lg font-semibold uppercase leading-snug tracking-[0.1em] text-white">
                {reason.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{reason.text}</p>
            </article>
          </FadeIn>
        ))}
      </div>
    </SectionWrapper>
  );
}
