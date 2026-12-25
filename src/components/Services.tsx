import { ArrowUpRight, Minus, Sparkles } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { PhotoPlaceholder } from './PhotoPlaceholder';

export function Services() {
  return (
    <section
      id="servicos"
      aria-labelledby="servicos-heading"
      className="scroll-mt-24 border-b border-line py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-end gap-6 border-b border-line pb-8 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-7">
            <p className="text-xs font-medium tracking-wider text-green uppercase">
              Especialidades
            </p>
            <h2
              id="servicos-heading"
              className="text-balance font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl"
            >
              Duas frentes complementares de{' '}
              <span className="italic text-brown">cuidado corporal</span>
            </h2>
          </div>
          <p className="text-pretty text-sm font-light leading-relaxed text-muted sm:text-base lg:col-span-5">
            Selecione a modalidade desejada para consultar disponibilidade de horários e
            atendimentos diretamente pelo WhatsApp oficial.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-8">
          {/* Block 1: Pilates (Protagonismo Verde Eucalipto da Logo) */}
          <article className="flex flex-col justify-between rounded-lg border border-green-brand/35 bg-surface p-5 sm:p-7">
            <div className="space-y-6">
              <div className="overflow-hidden rounded-md border border-line bg-stone">
                <img
                  src="/images/estudio-pilates-ambiente-2.jpg"
                  alt="Sala de Pilates do Espaço Imagem Corporal com parede espelhada e aparelhos"
                  width={960}
                  height={640}
                  loading="lazy"
                  decoding="async"
                  className="photo-editorial-muted aspect-[16/10] w-full object-cover"
                />
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl">
                    Pilates
                  </h3>
                  <span className="rounded-sm bg-green-soft px-2.5 py-1 text-xs font-medium tracking-wide text-green">
                    Credenciado <span translate="no">Metacorpus</span>
                  </span>
                </div>

                <p className="text-pretty text-sm font-light leading-relaxed text-muted sm:text-base">
                  Prática voltada para funcionalidade, alinhamento postural, fortalecimento e
                  consciência corporal, conduzida em espaço credenciado ao método{' '}
                  <span translate="no" className="font-normal text-ink">
                    Metacorpus
                  </span>
                  .
                </p>
              </div>

              <ul className="space-y-2.5 border-t border-line pt-4 text-sm text-ink">
                <li className="flex items-start gap-2.5">
                  <Minus className="mt-1 h-4 w-4 shrink-0 text-green-brand" strokeWidth={1.9} aria-hidden="true" />
                  <span>Postura, mobilidade, fortalecimento e bem-estar no dia a dia</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Minus className="mt-1 h-4 w-4 shrink-0 text-green-brand" strokeWidth={1.9} aria-hidden="true" />
                  <span>
                    Espaço credenciado ao método <span translate="no">Metacorpus</span>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Minus className="mt-1 h-4 w-4 shrink-0 text-green-brand" strokeWidth={1.9} aria-hidden="true" />
                  <span>Atendimento com hora marcada na Parquelândia</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-2">
              <a
                href={BUSINESS.whatsappPilatesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-green px-5 py-3 text-sm font-medium tracking-wide text-on-dark transition-colors hover:bg-green-hover active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green"
              >
                <span>Consultar horários no WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* Block 2: Estética (Protagonismo Marrom Nogueira + toque Areia-Pêssego da Logo) */}
          <article className="flex flex-col justify-between rounded-lg border border-brown-brand/35 bg-surface p-5 sm:p-7">
            <div className="space-y-6">
              <PhotoPlaceholder
                icon={Sparkles}
                aspectClassName="aspect-[16/10]"
                title="Sala de Estética — Espaço reservado"
                caption="Área destinada à fotografia real da sala de procedimentos estéticos do estúdio."
              />

              <div className="space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl">
                    Estética
                  </h3>
                  <span className="rounded-sm border border-peach-sand/60 bg-peach-soft px-2.5 py-1 text-xs font-medium tracking-wide text-brown">
                    Cuidado corporal
                  </span>
                </div>

                <p className="text-pretty text-sm font-light leading-relaxed text-muted sm:text-base">
                  Procedimentos estéticos integrados ao cuidado com o corpo, realizados em um
                  ambiente silencioso, reservado e alinhado à proposta de bem-estar do espaço na
                  Parquelândia.
                </p>
              </div>

              <ul className="space-y-2.5 border-t border-line pt-4 text-sm text-ink">
                <li className="flex items-start gap-2.5">
                  <Minus className="mt-1 h-4 w-4 shrink-0 text-brown-brand" strokeWidth={1.9} aria-hidden="true" />
                  <span>Procedimentos estéticos integrados à rotina de autocuidado</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Minus className="mt-1 h-4 w-4 shrink-0 text-brown-brand" strokeWidth={1.9} aria-hidden="true" />
                  <span>Ambiente tranquilo no mesmo endereço de movimento e saúde</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Minus className="mt-1 h-4 w-4 shrink-0 text-brown-brand" strokeWidth={1.9} aria-hidden="true" />
                  <span>Consulta de atendimentos disponíveis direto pelo WhatsApp</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-2">
              <a
                href={BUSINESS.whatsappEsteticaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-brown px-5 py-3 text-sm font-medium tracking-wide text-on-dark transition-colors hover:bg-brown-hover active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green"
              >
                <span>Atendimentos no WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
