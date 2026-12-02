'use client'

import Image from 'next/image'
import { Mountain, Sunrise, Trees, Users } from 'lucide-react'
import { useLanguage } from './language-provider'
import { SectionHeading } from './section-heading'

const valueIcons = [Mountain, Sunrise, Trees, Users]

export function About() {
  const { t } = useLanguage()

  return (
    <section id="about" className="py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} text={t.about.text} />
          <ul className="mt-12 grid gap-8 sm:grid-cols-2">
            {t.about.values.map((item, idx) => {
              const Icon = valueIcons[idx]
              return (
                <li key={item.title} className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-forest text-snow">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-wood-dark">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="relative grid grid-cols-5 gap-4">
          <div className="relative col-span-3 aspect-[3/4] overflow-hidden rounded-2xl">
            <Image
              src="/media/house.jpg"
              alt={t.about.houseAlt}
              fill
              sizes="(min-width: 1024px) 30vw, 60vw"
              className="object-cover"
            />
          </div>
          <div className="col-span-2 flex flex-col gap-4 pt-16">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
              <Image
                src="/media/photo-15.jpg"
                alt={t.about.guestAlt}
                fill
                sizes="(min-width: 1024px) 20vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="rounded-2xl bg-wood-dark p-5 text-snow">
              <p className="font-serif text-4xl">100%</p>
              <p className="mt-1 text-sm text-snow/75">{t.about.statText}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
