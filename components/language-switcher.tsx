'use client'

import { Globe } from 'lucide-react'
import { locales } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/components/language-provider'

export function LanguageSwitcher({ showFullNames = false }: { showFullNames?: boolean }) {
  const { locale, setLocale, t } = useLanguage()

  return (
    <div
      className="relative z-10 inline-flex flex-wrap items-center gap-1 rounded-full border border-snow/20 bg-wood-dark/70 px-2 py-1 text-xs shadow-sm"
      role="group"
      aria-label={t.topBar.languageLabel}
    >
      <Globe className="ml-0.5 mr-0.5 size-3.5 shrink-0 text-[#a8cc5c]" aria-hidden="true" />
      {locales.map((item) => {
        const active = locale === item.code
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => setLocale(item.code)}
            title={item.label}
            aria-label={item.label}
            aria-pressed={active}
            className={cn(
              'rounded-full px-2 py-0.5 font-medium tracking-wide transition-colors',
              active
                ? 'bg-[#a8cc5c] text-wood-dark'
                : 'text-snow/80 hover:bg-snow/15 hover:text-snow',
            )}
          >
            {showFullNames ? `${item.short} · ${item.label}` : item.short}
          </button>
        )
      })}
    </div>
  )
}
