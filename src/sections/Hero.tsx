import { motion } from 'framer-motion';
import { Play, ChevronDown, Crosshair } from 'lucide-react';
import heroBg from '@/assets/images/hero-bg.jpg';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Тактический отряд в дыму ночью — атмосфера Counter-Strike 2"
          className="h-full w-full scale-105 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-graphite-950/80 via-graphite-950/70 to-graphite-950" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(13,17,23,0.75)_100%)]" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto max-w-4xl px-4 pb-24 pt-28 text-center sm:px-6"
      >
        <motion.p
          variants={item}
          className="font-heading text-xs font-medium uppercase tracking-[0.45em] text-slate-400 sm:text-sm"
        >
          Valve Corporation · 2023
        </motion.p>

        <motion.h1
          variants={item}
          className="mt-6 font-heading text-6xl font-bold uppercase leading-[1.05] tracking-wide text-white sm:text-7xl lg:text-8xl"
        >
          Counter-<span className="text-accent">Strike</span>&nbsp;2
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-5 font-heading text-xl font-medium uppercase tracking-[0.3em] text-ice sm:text-2xl"
        >
          Тактика. Точность. Победа.
        </motion.p>

        <motion.p
          variants={item}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
        >
          Легендарный соревновательный шутер на новом движке Source 2: переработанная графика,
          честная обратная связь по каждому выстрелу и самые напряжённые 13 раундов в вашей жизни.
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#modes"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-8 py-4 font-heading text-base font-semibold uppercase tracking-[0.15em] text-white transition-all hover:-translate-y-0.5 hover:bg-accent-deep hover:shadow-[0_8px_32px_rgba(249,115,22,0.45)] focus-visible:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-950 sm:w-auto"
          >
            <Crosshair className="h-5 w-5" aria-hidden="true" />
            Играть бесплатно
          </a>
          <a
            href="https://www.youtube.com/watch?v=cVGiUXWYhTk"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/25 px-8 py-4 font-heading text-base font-semibold uppercase tracking-[0.15em] text-white transition-all hover:-translate-y-0.5 hover:border-ice hover:text-ice hover:shadow-[0_8px_32px_rgba(56,189,248,0.25)] focus-visible:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-950 sm:w-auto"
          >
            <Play className="h-5 w-5" aria-hidden="true" />
            Смотреть трейлер
          </a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#modes"
        aria-label="Прокрутить вниз к игровым режимам"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-slate-400 transition-colors hover:text-accent focus-visible:text-accent focus-visible:outline-none"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="block"
        >
          <ChevronDown className="h-8 w-8" aria-hidden="true" />
        </motion.span>
      </motion.a>
    </section>
  );
}
