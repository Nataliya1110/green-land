'use client'

import Image from 'next/image'
import { ArrowUpRight, Bus, Leaf, ShieldCheck, Sun, UtensilsCrossed } from 'lucide-react'
import { openBookingModal } from '@/lib/booking'
import { conversionContent } from '@/lib/i18n-conversion'
import { links } from '@/lib/site'
import { useLanguage } from './language-provider'

const advantageIcons = [ShieldCheck, Sun, UtensilsCrossed, Bus]

export function Retreats() {
  const { locale, t } = useLanguage()
  const retreats = conversionContent[locale].retreats

  return (
    <section id="retreats" className="relative overflow-hidden bg-forest py-24 text-snow md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-md border border-snow/20 bg-wood-dark/35 px-3 py-1.5 text-xs font-medium tracking-wide text-[#a8cc5c]">
              <Leaf className="size-3.5 shrink-0" aria-hidden="true" />
              <span>{retreats.badge}</span>
            </p>
            <h2 className="mt-4 text-balance font-serif text-3xl font-medium leading-tight text-snow md:text-5xl">
              {retreats.title}
            </h2>
            <p className="mt-5 max-w-2xl text-pretty leading-relaxed text-snow/80 md:text-lg">
              {retreats.subtitle}
            </p>

            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {retreats.advantages.map((advantage, idx) => {
                const Icon = advantageIcons[idx]
                return (
                  <li
                    key={advantage.title}
                    className="rounded-2xl border border-snow/15 bg-wood-dark/25 p-5"
                  >
                    <Icon className="size-5 text-[#a8cc5c]" aria-hidden="true" />
                    <h3 className="mt-3 font-serif text-xl font-medium text-snow">
                      {advantage.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-snow/78">
                      {advantage.text}
                    </p>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl lg:col-span-5">
            <Image
              src="/media/retreat-foto.jpg"
              alt={t.retreats.imageAlt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-center"
            />
            <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-wood-dark/80 p-5 backdrop-blur-md">
              <p className="font-serif text-xl italic">{t.retreats.quote}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-snow/15 bg-wood-dark/30 p-6 md:p-8">
          <h3 className="font-serif text-2xl font-medium text-snow md:text-3xl">
            {retreats.stepsTitle}
          </h3>
          <ol className="mt-6 grid gap-6 md:grid-cols-3">
            {retreats.steps.map((step, idx) => (
              <li key={step.title} className="border-t border-snow/20 pt-4">
                <span className="font-serif text-2xl font-medium text-[#a8cc5c]">
                  0{idx + 1}
                </span>
                <h4 className="mt-2 font-serif text-xl text-snow">{step.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-snow/80">{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => openBookingModal('retreat')}
              className="cursor-pointer rounded-full bg-snow px-7 py-3.5 text-sm font-medium text-forest transition-colors hover:bg-[#e7dccb]"
            >
              {retreats.ctaPrimary}
            </button>
            <a
              href={links.instagramDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-snow/35 px-6 py-3.5 text-sm font-medium text-snow transition-colors hover:bg-snow/10"
            >
              {retreats.ctaSecondary}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
