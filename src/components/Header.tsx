import { Crosshair } from 'lucide-react';
import { Link } from 'lucide-react';

const NAV_ITEMS = [
  { href: '#modes', label: 'Режимы' },
  { href: '#maps', label: 'Карты' },
  { href: '#weapons', label: 'Оружие' },
  { href: '#why', label: 'Почему CS2' },
];

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-graphite-950/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-white transition-colors hover:text-accent-soft focus-visible:text-accent-soft focus-visible:outline-none"
        >
          <Crosshair className="h-6 w-6 text-accent" strokeWidth={2.2} aria-hidden="true" />
          <span className="font-heading text-lg font-semibold uppercase tracking-[0.2em]">CS2</span>
        </a>

        <nav aria-label="Основная навигация">
          <ul className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="font-heading text-sm font-medium uppercase tracking-[0.2em] text-slate-300 transition-colors hover:text-white focus-visible:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-950"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#modes"
          className="hidden items-center gap-2 rounded-lg bg-accent px-4 py-2 font-heading text-sm font-semibold uppercase tracking-[0.15em] text-white transition-all hover:bg-accent-deep hover:shadow-[0_0_24px_rgba(249,115,22,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-950 sm:inline-flex"
        >
          <Link className="h-4 w-4" aria-hidden="true" />
          Играть
        </a>
      </div>
    </header>
  );
}
