import { ArrowUpRight } from 'lucide-react';
import { BUSINESS } from '../data/business';

const FIRST_CONTACT_STEPS = [
  {
    step: 'I',
    title: 'Conversa direta no WhatsApp',
    description:
      'Toque em qualquer botão de agendamento para falar diretamente com o canal oficial do espaço, sem cadastros ou formulários.',
  },
  {
    step: 'II',
    title: 'Alinhamento da sua necessidade',
    description:
      'Informe se busca Pilates ou Estética para receber as orientações adequadas sobre funcionamento e disponibilidade.',
  },
  {
    step: 'III',
    title: 'Agendamento na Parquelândia',
    description:
      'Combine o melhor horário disponível com a equipe para realizar seu atendimento na R. Érico Mota, 266 - Loja 288.',
  },
] as const;

export function About() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-heading"
      className="scroll-mt-24 border-b border-line bg-green-soft/75 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-wider text-green uppercase">
                O espaço
              </p>
              <h2
                id="sobre-heading"
                className="text-balance font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl"
              >
                Movimento consciente e tranquilidade na{' '}
                <span className="italic text-brown">Parquelândia</span>
              </h2>
            </div>

            <p className="text-pretty text-base font-light leading-relaxed text-muted">
              Situado na <strong className="font-medium text-ink">{BUSINESS.streetAddress}</strong>,
              o <strong className="font-medium text-ink">{BUSINESS.fullName}</strong> reúne estrutura
              dedicada à saúde postural, funcionalidade e cuidado estético em Fortaleza.
            </p>

            <p className="text-pretty text-base font-light leading-relaxed text-muted">
              Como espaço credenciado ao método{' '}
              <span translate="no" className="font-medium text-ink">
                Metacorpus
              </span>{' '}
              no Pilates, o atendimento prioriza acompanhamento atento e ambiente organizado,
              integrando bem-estar físico e procedimentos estéticos em um só lugar.
            </p>

            <div className="grid gap-4 border-t border-green-brand/25 pt-6 sm:grid-cols-2">
              <div className="rounded-lg border border-green-brand/30 bg-surface p-4">
                <p className="text-xs font-medium tracking-wider text-green uppercase">
                  Credenciamento
                </p>
                <p className="mt-1.5 text-sm font-medium text-ink">
                  Método <span translate="no">Metacorpus</span>
                </p>
                <p className="mt-1 text-xs font-light leading-relaxed text-muted">
                  Referência técnica aplicada ao acompanhamento em Pilates.
                </p>
              </div>

              <div className="rounded-lg border border-brown-brand/30 bg-surface p-4">
                <p className="text-xs font-medium tracking-wider text-brown-brand uppercase">
                  Endereço único
                </p>
                <p className="mt-1.5 text-sm font-medium text-ink">Pilates &amp; Estética</p>
                <p className="mt-1 text-xs font-light leading-relaxed text-muted">
                  {BUSINESS.streetAddress}, {BUSINESS.neighborhood}.
                </p>
              </div>
            </div>
          </div>

          {/* Deep Walnut-Brown panel paired with Eucalyptus-Green CTA */}
          <div className="rounded-lg bg-brown-panel p-6 text-on-dark sm:p-9 lg:col-span-6">
            <div className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-green-brand" aria-hidden="true" />
              <p className="text-xs font-medium tracking-wider text-olive-sand uppercase">
                Primeiro atendimento
              </p>
            </div>
            <h3 className="mt-2 font-serif text-3xl tracking-tight text-on-dark sm:text-4xl">
              Como agendar sua visita
            </h3>
            <p className="mt-2 text-sm font-light leading-relaxed text-on-dark-muted">
              Todo o contato inicial acontece de forma direta e reservada pelo WhatsApp oficial.
            </p>

            <ol className="mt-7 divide-y divide-olive-sand/20 border-y border-olive-sand/20">
              {FIRST_CONTACT_STEPS.map((item) => (
                <li key={item.step} className="flex items-start gap-4 py-4">
                  <span
                    aria-hidden="true"
                    className="w-6 shrink-0 pt-0.5 font-serif text-xl italic text-peach-sand"
                  >
                    {item.step}.
                  </span>
                  <div className="min-w-0 space-y-1">
                    <h4 className="text-sm font-medium text-on-dark sm:text-base">{item.title}</h4>
                    <p className="text-pretty text-xs font-light leading-relaxed text-on-dark-muted sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-7">
              <a
                href={BUSINESS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-green px-6 py-3.5 text-sm font-medium tracking-wide text-on-dark transition-colors hover:bg-green-hover active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-soft"
              >
                <span>Conversar pelo WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
