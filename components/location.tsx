'use client'

import { Mail, MapPin, Navigation, Phone } from 'lucide-react'
import { contacts, links } from '@/lib/site'
import { useLanguage } from '@/components/language-provider'
import { SectionHeading } from './section-heading'

export function Location() {
  const { locale, t } = useLanguage()
  const mapLang = locale === 'md' ? 'ro' : locale
  const territoryLabel = ({ uk: 'Оглянути територію', en: 'Explore the grounds', ro: 'Descoperiți proprietatea', md: 'Descoperiți proprietatea', pl: 'Poznaj teren' } as const)[locale]
  const mapSrc = `https://www.google.com/maps?q=48.344518,24.4319733&z=15&hl=${mapLang}&output=embed`

  return (
    <section id="location" className="py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <SectionHeading
            eyebrow={t.location.eyebrow}
            title={t.location.title}
            text={t.location.text}
          />
          <div className="mt-10 flex flex-col gap-4 rounded-2xl bg-card p-7 shadow-sm">
            <p className="flex items-start gap-3 text-foreground">
              <MapPin className="mt-0.5 size-5 shrink-0 text-wood" aria-hidden="true" />
              <span>
                {t.location.address}
                <span className="mt-1 block text-sm text-muted-foreground">GPS: 48.344518, 24.431973</span>
              </span>
            </p>
            <div className="flex flex-col gap-2.5 border-t border-border pt-4 text-sm">
              {contacts.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="flex items-center justify-between gap-3 text-foreground transition-colors hover:text-forest"
                >
                  <span className="flex items-center gap-2.5">
                    <Phone className="size-4 shrink-0 text-wood" aria-hidden="true" />
                    <span className="font-medium">{phone.display}</span>
                  </span>
                  <span className="text-xs text-muted-foreground">{phone.operator}</span>
                </a>
              ))}
              <a
                href={`mailto:${contacts.email}`}
                className="flex items-center gap-2.5 text-foreground transition-colors hover:text-forest"
              >
                <Mail className="size-4 shrink-0 text-wood" aria-hidden="true" />
                <span>{contacts.email}</span>
              </a>
            </div>
            <a
              href="#territory"
              className="mt-2 flex items-center justify-center gap-2 rounded-full border border-forest py-3.5 font-medium text-forest transition-colors hover:bg-forest/5"
            >
              <MapPin className="size-4" aria-hidden="true" />
              {territoryLabel}
            </a>
            <a
              href={links.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-forest py-3.5 font-medium text-snow transition-colors hover:bg-wood-dark"
            >
              <Navigation className="size-4" aria-hidden="true" />
              {t.location.cta}
            </a>
          </div>
        </div>
        <div className="min-h-96 overflow-hidden rounded-2xl border border-border lg:col-span-3">
          <iframe
            src={mapSrc}
            title={t.location.mapTitle}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="size-full min-h-96"
          />
        </div>
      </div>
    </section>
  )
}
