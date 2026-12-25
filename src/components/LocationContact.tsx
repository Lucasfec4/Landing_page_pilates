import { ArrowUpRight, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS } from '../data/business';

export function LocationContact() {
  return (
    <section
      id="localizacao"
      aria-labelledby="localizacao-heading"
      className="scroll-mt-24 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-medium tracking-wider text-green uppercase">
            Localização &amp; Contato
          </p>
          <h2
            id="localizacao-heading"
            className="text-balance font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl"
          >
            Visite o espaço ou fale pelos{' '}
            <span className="italic text-green">canais oficiais</span>
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Address card */}
          <div className="flex flex-col justify-between rounded-lg border border-line bg-surface p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-6">
              <div className="flex items-center gap-2.5 text-brown-brand">
                <MapPin className="h-4 w-4 shrink-0 text-terracotta" strokeWidth={1.8} aria-hidden="true" />
                <span className="text-xs font-medium tracking-wider uppercase">
                  Endereço em Fortaleza
                </span>
              </div>

              <address className="not-italic space-y-1.5">
                <p className="font-serif text-3xl tracking-tight text-ink sm:text-4xl">
                  {BUSINESS.streetAddress}
                </p>
                <p className="text-base font-light text-muted">
                  {BUSINESS.neighborhood}, {BUSINESS.cityState} · CEP {BUSINESS.cep}
                </p>
              </address>

              <div className="rounded-md border border-green-brand/30 bg-green-soft/50 p-4">
                <p className="text-xs font-medium text-ink sm:text-sm">
                  Como chegar na {BUSINESS.neighborhood}
                </p>
                <p className="mt-1 text-xs font-light leading-relaxed text-muted">
                  Abra a ficha oficial do estabelecimento no Google Maps para traçar sua rota até a{' '}
                  {BUSINESS.streetAddress}.
                </p>
              </div>
            </div>

            <div className="mt-7 pt-2">
              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md border border-green-brand/45 bg-green-soft/60 px-6 py-3 text-sm font-medium text-green transition-colors hover:bg-green-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green sm:w-auto"
              >
                <span>Abrir no Google Maps</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-green" strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Direct channels card */}
          <div className="flex flex-col justify-between gap-6 rounded-lg border border-line bg-surface p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-3">
              <p className="text-xs font-medium tracking-wider text-brown-brand uppercase">
                Atendimento digital
              </p>
              <h3 className="font-serif text-3xl tracking-tight text-ink">
                Canais diretos
              </h3>
              <p className="text-sm font-light leading-relaxed text-muted">
                Agende pelo WhatsApp oficial ou acompanhe a rotina do estúdio no Instagram.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={BUSINESS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-14 w-full items-center justify-between gap-3 rounded-md bg-brown px-5 py-4 text-on-dark transition-colors hover:bg-brown-hover active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green"
              >
                <span className="flex min-w-0 items-center gap-3.5">
                  <MessageCircle className="h-5 w-5 shrink-0 opacity-90" strokeWidth={1.7} aria-hidden="true" />
                  <span className="min-w-0 text-left">
                    <span className="block text-sm font-medium">WhatsApp oficial</span>
                    <span className="block truncate text-xs font-light text-on-dark-muted">
                      {BUSINESS.whatsappDisplay}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 opacity-85" strokeWidth={1.8} aria-hidden="true" />
              </a>

              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-14 w-full items-center justify-between gap-3 rounded-md border border-brown-brand/35 bg-brown-soft/55 px-5 py-4 text-ink transition-colors hover:bg-brown-soft active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green"
              >
                <span className="flex min-w-0 items-center gap-3.5">
                  <Instagram className="h-5 w-5 shrink-0 text-brown" strokeWidth={1.7} aria-hidden="true" />
                  <span className="min-w-0 text-left">
                    <span className="block text-sm font-medium">Instagram oficial</span>
                    <span translate="no" className="block truncate text-xs font-light text-muted">
                      {BUSINESS.instagramHandle}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-brown-brand" strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
