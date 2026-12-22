'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Leaf, Menu, X } from 'lucide-react'
import { openBookingModal, useBookingModal } from '@/lib/booking'
import { nav } from '@/lib/site'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/components/language-provider'
import { LanguageSwitcher } from './language-switcher'

export function SiteHeader() {
  const { t, locale } = useLanguage()
  const pathname = usePathname()
  const navHref = (href: string) => {
    const prefix = locale === 'uk' ? '' : `/${locale}`
    const segments = (pathname ?? '').split('/').filter(Boolean)
    const isHome = segments.length === 0 || (segments.length === 1 && ['en', 'ro', 'md', 'pl'].includes(segments[0]))

    if (href.startsWith('#')) return isHome ? href : `${prefix}/${href}`
    if (href.startsWith('/')) return `${prefix}${href}`
    return href
  }

  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [showMobileBooking, setShowMobileBooking] = useState(false)
  const { isOpen: bookingModalOpen } = useBookingModal()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      setShowMobileBooking(window.scrollY > 180)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const discountLabel = ({
    uk: 'Бронювання зі знижкою 5%',
    en: 'Book with 5% off',
    ro: 'Rezervă cu 5% reducere',
    md: 'Rezervă cu 5% reducere',
    pl: 'Rezerwuj z rabatem 5%',
  } as const)[locale]

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-500',
        scrolled || open ? 'bg-wood-dark/90 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-md' : 'bg-gradient-to-b from-wood-dark/45 to-transparent',
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <a href={navHref('#top')} className="flex shrink-0 items-center gap-2 text-snow" aria-label="Green Land — на головну">
          <Leaf className="size-5 text-[#a8cc5c]" aria-hidden="true" />
          <span className="font-serif text-xl tracking-[0.16em] sm:text-2xl">GREEN LAND</span>
        </a>

        <nav aria-label={t.header.mainNavAria} className="hidden flex-1 lg:block">
          <ul className="flex items-center justify-center gap-5 xl:gap-7 text-sm text-snow/85">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={navHref(item.href)} className="whitespace-nowrap transition-colors hover:text-[#d5e7ad]">
                  {t.nav[item.key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2.5 sm:gap-3">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => openBookingModal()}
            aria-label={discountLabel}
            className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#b8d77a]/65 bg-wood-dark/55 px-3.5 py-2 text-snow shadow-sm backdrop-blur-sm transition-colors hover:border-[#d5e7ad] hover:bg-wood-dark/80 sm:px-4"
          >
            <span className="text-base font-semibold leading-none text-[#d5e7ad]">−5%</span>
            <span className="hidden text-xs font-medium md:inline">{({ uk: 'Бронювання на сайті', en: 'Direct booking', ro: 'Rezervare directă', md: 'Rezervare directă', pl: 'Rezerwacja bezpośrednia' } as const)[locale]}</span>
          </button>
          <button
            type="button"
            className="rounded-full p-2 text-snow transition-colors hover:bg-snow/10 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.header.closeMenu : t.header.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label={t.header.mobileNavAria} className="border-t border-snow/10 bg-wood-dark/95 backdrop-blur-md lg:hidden">
          <ul className="flex flex-col px-5 py-4 text-snow">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={navHref(item.href)} className="block border-b border-snow/10 py-3 text-base" onClick={() => setOpen(false)}>
                  {t.nav[item.key]}
                </a>
              </li>
            ))}
            <li className="pt-4">
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  openBookingModal()
                }}
                className="block w-full cursor-pointer rounded-full bg-snow py-3 text-center text-sm font-semibold text-wood-dark"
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
              {({ uk: 'Обрати дати та забронювати', en: 'Choose dates & book', ro: 'Alege datele și rezervă', md: 'Alege datele și rezervă', pl: 'Wybierz daty i rezerwuj' } as const)[locale]}
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
