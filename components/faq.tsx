'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { conversionContent } from '@/lib/i18n-conversion'
import { cn } from '@/lib/utils'
import { useLanguage } from './language-provider'
import { SectionHeading } from './section-heading'

type FaqTabId = 'families' | 'retreats'

const DEFAULT_OPEN: Record<FaqTabId, number[]> = {
  families: [0, 1],
  retreats: [0, 1],
}

export function Faq() {
  const { locale } = useLanguage()
  const copy = conversionContent[locale].faq
  const [activeTabId, setActiveTabId] = useState<FaqTabId>('families')
  const [openIndices, setOpenIndices] = useState<Record<FaqTabId, number[]>>(DEFAULT_OPEN)

  const currentTab = copy.tabs.find((tab) => tab.id === activeTabId) ?? copy.tabs[0]
  const currentOpen = openIndices[currentTab.id]

  const toggleItem = (idx: number) => {
    setOpenIndices((prev) => {
      const list = prev[currentTab.id]
      const exists = list.includes(idx)
      return {
        ...prev,
        [currentTab.id]: exists ? list.filter((i) => i !== idx) : [...list, idx],
      }
    })
  }

  return (
    <section id="faq" className="bg-secondary/60 py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} text={copy.subtitle} />

        <div
          className="mt-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label={copy.title}
        >
          {copy.tabs.map((tab) => {
            const active = tab.id === currentTab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTabId(tab.id)}
                className={cn(
                  'rounded-xl px-4 py-2.5 text-sm font-medium transition-colors',
                  active
                    ? 'bg-forest text-snow'
                    : 'bg-card text-wood-dark ring-1 ring-border hover:bg-card/80',
                )}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        <ul className="mt-8 space-y-3">
          {currentTab.items.map((item, idx) => {
            const isOpen = currentOpen.includes(idx)
            return (
              <li
                key={`${currentTab.id}-${item.question}`}
                className="overflow-hidden rounded-2xl bg-card ring-1 ring-border"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-serif text-xl font-medium text-wood-dark md:text-2xl">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      'size-5 shrink-0 text-forest transition-transform duration-300',
                      isOpen && 'rotate-180',
                    )}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-border/60 px-6 pb-5 pt-4 text-sm leading-relaxed text-muted-foreground md:max-w-[72ch] md:text-base">
                    {item.answer}
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
