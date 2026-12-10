'use client'

import { Leaf, Mail, MapPin, Phone } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { contacts, links, nav } from '@/lib/site'
import { useLanguage } from './language-provider'

export function SiteFooter() {
  const { t, locale } = useLanguage()
  const pathname = usePathname()
  const navHref = (href: string) => {
    const prefix = locale === 'uk' ? '' : `/${locale}`
    const segments = (pathname ?? '').split('/').filter(Boolean)
    const isHome = segments.length === 0 || (segments.length === 1 && ['en', 'ro', 'md', 'pl'].includes(segments[0]))

    if (href.startsWith('#')) {
      return isHome ? href : `${prefix}/${href}`
    }

    if (href.startsWith('/')) return `${prefix}${href}`
    return href
  }

  const socials = [
    { href: links.instagramDirect, label: t.footer.directLabel, handle: t.footer.directHandle },
    { href: links.instagram, label: 'Instagram', handle: '@green_land_bukovel' },
    { href: links.threads, label: 'Threads', handle: '@green_land_bukovel' },
    { href: links.tiktok, label: 'TikTok', handle: '@green.land.bukovel' },
  ]

  return (
    <footer id="contacts" className="bg-wood-dark text-snow">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="flex items-center gap-2 font-serif text-3xl tracking-[0.18em]">
              <Leaf className="size-6 text-[#a8cc5c]" aria-hidden="true" />
              GREEN LAND
            </p>
            <p className="mt-4 max-w-sm leading-relaxed text-snow/70">{t.footer.tagline}</p>
          </div>

          <nav aria-label={t.footer.navAria}>
            <h2 className="text-xs font-semibold uppercase tracking-[0.3em] text-[#e0b67a]">
              {t.footer.sectionsHeading}
            </h2>
            <ul className="mt-5 grid grid-cols-2 gap-3 text-snow/80">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={navHref(item.href)} className="hover:text-snow">
                    {t.nav[item.key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.3em] text-[#e0b67a]">
              {t.footer.contactsHeading}
            </h2>
            <ul className="mt-5 flex flex-col gap-3.5 text-sm text-snow/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-[#a8cc5c]" aria-hidden="true" />
                <a
                  href={links.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed hover:text-[#a8cc5c]"
                >
                  {t.location.address}
                </a>
              </li>
              {contacts.phones.map((phone) => (
                <li key={phone.href}>
                  <a
                    href={phone.href}
                    className="flex items-center justify-between gap-3 hover:text-[#a8cc5c]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Phone className="size-4 shrink-0 text-[#a8cc5c]" aria-hidden="true" />
                      <span>{phone.display}</span>
                    </span>
                    <span className="text-xs text-snow/75">{phone.operator}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${contacts.email}`}
                  className="flex items-center gap-2.5 hover:text-[#a8cc5c]"
                >
                  <Mail className="size-4 shrink-0 text-[#a8cc5c]" aria-hidden="true" />
                  <span>{contacts.email}</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.3em] text-[#e0b67a]">
              {t.footer.socialsHeading}
            </h2>
            <ul className="mt-5 flex flex-col gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-baseline justify-between gap-4 border-b border-snow/15 pb-3 hover:text-[#a8cc5c]"
                  >
                    <span className="font-medium">{s.label}</span>
                    <span className="text-sm text-snow/75">{s.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-16 border-t border-snow/10 pt-6 text-sm text-snow/75">
          {'© '}
          {new Date().getFullYear()} {t.footer.copyrightSuffix}
        </p>
      </div>
    </footer>
  )
}
