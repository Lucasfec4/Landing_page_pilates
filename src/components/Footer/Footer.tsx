import { BUSINESS, NAV_ITEMS } from '../../data/business';

export function Footer() {
  return (
    <footer className="border-t border-line bg-stone">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-6">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo-imagem-corporal.png"
                alt=""
                width={374}
                height={224}
                loading="lazy"
                className="h-8 w-auto shrink-0 object-contain"
              />
              <p
                translate="no"
                className="font-serif text-2xl tracking-tight text-ink sm:text-3xl"
              >
                {BUSINESS.shortName}
              </p>
            </div>
            <p className="text-sm font-normal text-brown">{BUSINESS.subtitle}</p>
            <p className="text-sm font-light leading-relaxed text-muted">
              {BUSINESS.pilatesCredential}
            </p>
            <address className="not-italic pt-0.5 text-sm font-light leading-relaxed text-muted">
              {BUSINESS.fullAddress} · CEP {BUSINESS.cep}
            </address>
          </div>

          <div className="space-y-3 lg:col-span-3">
            <p className="text-xs font-medium tracking-wider text-green uppercase">
              Navegação
            </p>
            <ul className="space-y-2 text-sm font-light text-muted">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="rounded-xs transition-colors hover:text-brown focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 lg:col-span-3">
            <p className="text-xs font-medium tracking-wider text-brown-brand uppercase">
              Canais oficiais
            </p>
            <ul className="space-y-2 text-sm font-light text-muted">
              <li>
                <a
                  href={BUSINESS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xs transition-colors hover:text-brown focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green"
                >
                  WhatsApp: {BUSINESS.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xs transition-colors hover:text-brown focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green"
                >
                  Instagram: <span translate="no">{BUSINESS.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xs transition-colors hover:text-brown focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green"
                >
                  Google Maps
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-line-strong/60 pt-6 text-center sm:text-left">
          <p className="text-xs font-light leading-relaxed text-muted">{BUSINESS.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
