import { Crosshair, Youtube, Twitch, Twitter, MessageCircle } from 'lucide-react';

const SOCIALS = [
  { label: 'YouTube', icon: Youtube, href: 'https://www.youtube.com' },
  { label: 'Twitch', icon: Twitch, href: 'https://www.twitch.tv' },
  { label: 'Twitter', icon: Twitter, href: 'https://twitter.com' },
  { label: 'Чат сообщества', icon: MessageCircle, href: 'https://discord.com' },
];

const LEGAL_LINKS = [
  { label: 'Политика конфиденциальности', href: '#top' },
  { label: 'Условия использования', href: '#top' },
  { label: 'Контакты', href: '#top' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-graphite-950/80 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col items-center gap-3 md:items-start">
            <a
              href="#top"
              className="flex items-center gap-2.5 text-white transition-colors hover:text-accent-soft focus-visible:text-accent-soft focus-visible:outline-none"
            >
              <Crosshair className="h-7 w-7 text-accent" strokeWidth={2.2} aria-hidden="true" />
              <span className="font-heading text-xl font-semibold uppercase tracking-[0.2em]">
                Counter-Strike 2
              </span>
            </a>
            <p className="max-w-xs text-center text-xs leading-relaxed text-slate-500 md:text-left">
              Фанатский проект о тактическом шутере Counter-Strike 2.
            </p>
          </div>

          <nav aria-label="Правовая информация">
            <ul className="flex flex-col items-center gap-3 md:items-start">
              {LEGAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white focus-visible:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <social.icon className="h-5 w-5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <p className="mt-10 border-t border-white/10 pt-6 text-center text-xs leading-relaxed text-slate-500">
          © 2026. Фанатский лендинг. Counter-Strike 2 и Valve являются товарными знаками Valve
          Corporation. Сайт не связан с Valve и не одобрен ею.
        </p>
      </div>
    </footer>
  );
}
