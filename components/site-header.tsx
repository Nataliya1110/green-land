'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { AtSign, Camera, Leaf, Menu, Music2, Phone, Send, X } from 'lucide-react'
import { openBookingModal, useBookingModal } from '@/lib/booking'
import { contacts, links, nav } from '@/lib/site'
import { conversionContent } from '@/lib/i18n-conversion'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/components/language-provider'
import { LanguageSwitcher } from './language-switcher'
import { LocalConditions } from './local-conditions'

export function SiteHeader() {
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
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [showMobileBooking, setShowMobileBooking] = useState(false)
  const { isOpen: bookingModalOpen } = useBookingModal()

  const socialLinks = [
    { href: links.instagram, label: 'Instagram', Icon: Camera },
    { href: links.telegram, label: 'Telegram', Icon: Send },
    { href: links.threads, label: 'Threads', Icon: AtSign },
    { href: links.tiktok, label: 'TikTok', Icon: Music2 },
  ]

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      setShowMobileBooking(window.scrollY > 180)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-500',
        scrolled || open ? 'bg-wood-dark/90 backdrop-blur-md' : 'bg-transparent',
      )}
    >
      <div className="border-b border-snow/10 bg-wood-dark/45 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-5 py-2 md:px-8">
          <LocalConditions />
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-snow/80" aria-label="Social media">
              {socialLinks.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="rounded-full p-1.5 transition-colors hover:bg-snow/10 hover:text-[#a8cc5c]"
                >
                  <Icon className="size-4" aria-hidden="true" />
                </a>
              ))}
            </div>
            <div className="hidden items-center gap-4 text-xs text-snow/80 xl:flex">
              {contacts.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="flex items-center gap-1.5 transition-colors hover:text-[#a8cc5c]"
                >
                  <Phone className="size-3 text-[#a8cc5c]" aria-hidden="true" />
                  <span>{phone.display}</span>
                </a>
              ))}
            </div>
            <LanguageSwitcher />
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 md:px-8">
        <a href={navHref("#top")} className="flex items-center gap-2 text-snow">
          <Leaf className="size-5 text-[#a8cc5c]" aria-hidden="true" />
          <span className="font-serif text-2xl tracking-[0.18em]">GREEN LAND</span>
        </a>

        <nav aria-label={t.header.mainNavAria} className="hidden lg:block">
          <ul className="flex items-center gap-6 text-sm text-snow/85">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={navHref(item.href)} className="transition-colors hover:text-snow">
                  {t.nav[item.key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => openBookingModal()}
            aria-label={({ uk: 'Забронювати зі знижкою 5%', en: 'Book with 5% off', ro: 'Rezervă cu 5% reducere', md: 'Rezervă cu 5% reducere', pl: 'Rezerwuj z rabatem 5%' } as const)[locale]}
            className="fixed right-4 top-[calc(5.5rem+3cm-2.75rem)] z-[70] hidden min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#a8cc5c]/70 bg-wood-dark/85 px-3 py-1.5 text-snow shadow-lg backdrop-blur-sm transition-colors hover:bg-wood-dark sm:inline-flex sm:right-7"
          >
            <span className="text-base font-bold leading-none text-[#c7e58c]">−5%</span>
            <span className="text-[11px] font-semibold sm:text-xs">{({ uk: 'Знижка при бронюванні на сайті', en: 'Book direct & save', ro: 'Rezervă direct și economisește', md: 'Rezervă direct și economisește', pl: 'Rezerwuj bezpośrednio i oszczędzaj' } as const)[locale]}</span>
          </button>
          <button
            type="button"
            className="rounded-full p-2 text-snow lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.header.closeMenu : t.header.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>


      <div className="px-5 pb-3 sm:hidden">
        <button
          type="button"
          onClick={() => openBookingModal()}
          aria-label={({ uk: 'Забронювати зі знижкою 5%', en: 'Book with 5% off', ro: 'Rezervă cu 5% reducere', md: 'Rezervă cu 5% reducere', pl: 'Rezerwuj z rabatem 5%' } as const)[locale]}
          className="flex min-h-9 w-full items-center justify-center gap-1.5 rounded-full border border-[#a8cc5c]/80 bg-wood-dark/90 px-3 py-1.5 text-snow shadow-lg backdrop-blur-sm"
        >
          <span className="text-lg font-bold leading-none text-[#c7e58c]">−5%</span>
          <span className="text-xs font-semibold">{({ uk: 'Бронюйте на сайті — знижка 5%', en: 'Book direct — save 5%', ro: 'Rezervă direct — 5% reducere', md: 'Rezervă direct — 5% reducere', pl: 'Rezerwuj bezpośrednio — 5% rabatu' } as const)[locale]}</span>
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label={t.header.mobileNavAria} className="border-t border-snow/10 lg:hidden">
          <ul className="flex flex-col px-5 py-4 text-snow">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={navHref(item.href)} className="block py-3 text-lg" onClick={() => setOpen(false)}>
                  {t.nav[item.key]}
                </a>
              </li>
            ))}
            <li className="py-2">
              <LanguageSwitcher showFullNames />
            </li>
            <li>
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  openBookingModal()
                }}
                className="mt-3 block w-full cursor-pointer rounded-full bg-snow py-3 text-center font-medium text-wood-dark"
              >
                {t.header.book}
              </button>
            </li>
          </ul>
        </nav>
      )}

      {showMobileBooking && !open && !bookingModalOpen && (
        <div className="mobile-booking-bar fixed inset-x-0 bottom-0 z-40 border-t border-snow/15 bg-wood-dark/95 px-5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-8px_30px_rgba(0,0,0,0.18)] backdrop-blur-md lg:hidden">
          <div className="mx-auto max-w-7xl">
            <button
              type="button"
              onClick={() => openBookingModal()}
              className="flex min-h-12 w-full items-center justify-center rounded-full bg-snow px-6 py-3 text-sm font-semibold tracking-wide text-wood-dark transition-colors hover:bg-[#e7dccb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8cc5c]"
            >
              {({ uk: 'Дати → Запит', en: 'Dates → Request', ro: 'Date → Cerere', md: 'Date → Cerere', pl: 'Daty → Zapytanie' } as const)[locale]}
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
