import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BUSINESS, NAV_ITEMS } from '../data/business';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/94 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2.5 px-4 py-3 sm:px-6">
        <a
          href="#inicio"
          onClick={closeMenu}
          className="group flex min-w-0 items-center gap-2.5 rounded-sm py-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green"
        >
          <img
            src="/images/logo-imagem-corporal.png"
            alt=""
            width={374}
            height={224}
            className="h-6 w-auto shrink-0 object-contain sm:h-8"
          />
          <span
            translate="no"
            className="truncate font-serif text-xl tracking-tight text-ink sm:text-3xl"
          >
            {BUSINESS.shortName}
          </span>
          <span className="hidden border-l border-line-strong pl-2.5 text-xs font-normal tracking-wide text-green lg:inline">
            Pilates &amp; Estética
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-sm py-1 text-sm font-normal text-muted transition-colors hover: text-brown focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={BUSINESS.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md bg-green px-3.5 py-2 text-xs font-medium tracking-wide text-on-dark transition-colors bg-[var(--color-green-brand)] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green sm:px-4 sm:py-2.5 sm:text-sm"
          >
            <span className="hidden sm:inline ">Agendar pelo WhatsApp</span>
            <span className="sm:hidden ">Agendar</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-85" strokeWidth={1.8} aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line-strong bg-surface text-ink transition-colors hover:bg-green-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="menu-mobile"
          aria-label="Menu móvel"
          className="border-t border-line bg-surface px-4 pb-5 pt-3 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-line/70">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={closeMenu}
                  className="flex min-h-11 items-center px-2 text-base font-normal text-ink transition-colors hover:bg-green-soft/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-1">
            <a
              href={BUSINESS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-brown px-5 py-3 text-sm font-medium text-on-dark transition-colors hover:bg-brown-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green"
            >
              <span>Agendar pelo WhatsApp</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
