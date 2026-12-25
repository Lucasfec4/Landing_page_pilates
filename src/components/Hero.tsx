import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { BUSINESS } from '../data/business';

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="scroll-mt-24 border-b border-line py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-7 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium tracking-wider text-green uppercase">
              <span className="inline-block h-2 w-2 rounded-full bg-green-brand" aria-hidden="true" />
              <span>
                {BUSINESS.neighborhood} · {BUSINESS.cityState}
              </span>
              <span className="text-olive-sand" aria-hidden="true">
                /
              </span>
              <span className="text-brown-brand">Pilates &amp; Estética</span>
            </div>

            <div className="space-y-5">
              <h1
                id="hero-heading"
                className="text-balance font-serif text-5xl leading-none tracking-tight text-ink sm:text-6xl lg:text-7xl"
              >
                Funcionalidade, postura e{' '}
                <span className="italic text-green">bem&#8209;estar integral</span>
              </h1>

              <p className="max-w-xl text-pretty text-base font-light leading-relaxed text-muted sm:text-lg">
                O <strong className="font-medium text-ink">{BUSINESS.shortName}</strong> integra{' '}
                <strong className="font-medium text-ink">Pilates</strong> (espaço credenciado ao
                método <span translate="no">Metacorpus</span>) e{' '}
                <strong className="font-medium text-ink">Estética</strong> em um ambiente moderno,
                sereno e pensado para a consciência do movimento.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={BUSINESS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-brown px-6 py-3.5 text-sm font-medium tracking-wide text-on-dark transition-colors hover:bg-brown-hover active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green sm:text-base"
              >
                <span>Agendar pelo WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
              </a>

              <a
                href="#servicos"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-green-brand/45 bg-green-soft/55 px-6 py-3.5 text-sm font-medium text-green transition-colors hover:bg-green-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green sm:text-base"
              >
                <span>Ver especialidades</span>
                <ArrowDownRight className="h-4 w-4 shrink-0 text-green" strokeWidth={1.7} aria-hidden="true" />
              </a>
            </div>

            {/* Architectural metadata ledger with subtle logo palette accents */}
            <dl className="grid grid-cols-1 gap-4 border-t border-line pt-6 sm:grid-cols-2">
              <div className="space-y-1">
                <dt className="flex items-center gap-2 text-xs font-medium tracking-wider text-green uppercase">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-green-brand" aria-hidden="true" />
                  <span>Método credenciado</span>
                </dt>
                <dd className="text-sm font-normal text-ink">
                  Pilates <span translate="no">Metacorpus</span>
                </dd>
              </div>
              <div className="space-y-1 sm:border-l sm:border-line sm:pl-6">
                <dt className="flex items-center gap-2 text-xs font-medium tracking-wider text-brown-brand uppercase">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-terracotta" aria-hidden="true" />
                  <span>Localização</span>
                </dt>
                <dd className="text-sm font-normal text-ink">
                  {BUSINESS.streetAddress}, {BUSINESS.neighborhood}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <figure className="overflow-hidden rounded-lg border border-line bg-surface p-2.5 sm:p-3">
              <div className="overflow-hidden rounded-md bg-stone">
                <img
                  src="/images/estudio-pilates-ambiente-1.jpg"
                  alt="Ambiente interno do Espaço Imagem Corporal na Parquelândia, com aparelhos de Pilates em madeira e iluminação clara"
                  width={1400}
                  height={1867}
                  fetchPriority="high"
                  className="photo-editorial-cool aspect-[4/3] w-full object-cover object-[50%_48%] sm:aspect-[5/4] lg:aspect-[4/5]"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-2 px-1.5 pb-0.5 pt-2.5 text-xs text-muted">
                <span>Espaço Imagem Corporal · {BUSINESS.neighborhood}</span>
                <span className="font-medium text-green">Foto real</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
