'use client'

import Image from 'next/image'
import { useState } from 'react'
import {
  CakeSlice,
  Clock,
  Coffee,
  CupSoda,
  Phone,
  Salad,
  Soup,
  Utensils,
  UtensilsCrossed,
} from 'lucide-react'
import { restaurantMenus, type MenuCategoryId } from '@/lib/restaurant-menu'
import { contacts } from '@/lib/site'
import { useLanguage } from './language-provider'
import { SectionHeading } from './section-heading'

const fotoUrl = (filename: string) =>
  `https://raw.githubusercontent.com/Nataliya1110/FOTO/main/${encodeURIComponent('Ресторан')}/${encodeURIComponent(filename)}`

const restaurantPhotos = [
  fotoUrl('929247559.jpg'),
  fotoUrl('929247679.jpg'),
  fotoUrl('929247688.jpg'),
]

const categoryIcons: Record<MenuCategoryId, typeof Coffee> = {
  breakfast: Coffee,
  soups: Soup,
  salads: Salad,
  mains: UtensilsCrossed,
  desserts: CakeSlice,
  drinks: CupSoda,
}

export function Restaurant() {
  const { locale, t } = useLanguage()
  const [activeCategory, setActiveCategory] = useState<'all' | MenuCategoryId>('all')

  const menu = restaurantMenus[locale]
  const visibleCategories =
    activeCategory === 'all'
      ? menu.categories
      : menu.categories.filter((category) => category.id === activeCategory)

  const orderPhone = contacts.phones[0]

  return (
    <section id="restaurant" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow={t.restaurant.eyebrow}
          title={t.restaurant.title}
          text={t.restaurant.text}
        />

        <div className="mt-14 grid gap-4 md:grid-cols-4 md:grid-rows-2">
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl md:col-span-2 md:row-span-2 md:aspect-auto">
            <Image
              src={restaurantPhotos[0]}
              alt={t.restaurant.imageAlts[0]}
              fill
              unoptimized
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-center"
            />
          </div>
          <div className="relative aspect-square overflow-hidden rounded-2xl">
            <Image
              src={restaurantPhotos[1]}
              alt={t.restaurant.imageAlts[1]}
              fill
              unoptimized
              sizes="(min-width: 768px) 25vw, 100vw"
              className="object-cover object-[50%_42%]"
            />
          </div>
          <div className="relative aspect-square overflow-hidden rounded-2xl">
            <Image
              src={restaurantPhotos[2]}
              alt={t.restaurant.imageAlts[2]}
              fill
              unoptimized
              sizes="(min-width: 768px) 25vw, 100vw"
              className="object-cover object-center"
            />
          </div>
          <ul className="flex flex-col justify-center gap-5 rounded-2xl bg-wood-dark p-7 text-snow md:col-span-2">
            <li className="flex gap-4">
              <Clock className="mt-1 size-5 shrink-0 text-[#e0b67a]" aria-hidden="true" />
              <div>
                <h3 className="font-serif text-xl">{t.restaurant.hoursTitle}</h3>
                <p className="text-sm leading-relaxed text-snow/80">{t.restaurant.hoursValue}</p>
              </div>
            </li>
            <li className="flex gap-4">
              <Phone className="mt-1 size-5 shrink-0 text-[#e0b67a]" aria-hidden="true" />
              <div>
                <h3 className="font-serif text-xl">{t.restaurant.orderTitle}</h3>
                <p className="text-sm leading-relaxed text-snow/80">
                  {t.restaurant.orderTextPrefix}{' '}
                  <a
                    href={orderPhone.href}
                    className="font-medium text-snow underline decoration-snow/40 underline-offset-4 transition-colors hover:text-[#e0b67a]"
                  >
                    {orderPhone.display}
                  </a>{' '}
                  {t.restaurant.orderTextSuffix}
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <Utensils className="mt-1 size-5 shrink-0 text-[#e0b67a]" aria-hidden="true" />
              <div>
                <h3 className="font-serif text-xl">{t.restaurant.breakfastNoteTitle}</h3>
                <p className="text-sm leading-relaxed text-snow/80">{t.restaurant.breakfastNoteText}</p>
              </div>
            </li>
          </ul>
        </div>

        <div className="mt-12 rounded-3xl bg-card p-6 ring-1 ring-border md:p-10">
          <div className="flex flex-col justify-between gap-6 border-b border-border pb-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-forest">
                GREEN LAND · {t.restaurant.eyebrow}
              </p>
              <h3 className="mt-2 font-serif text-3xl font-medium text-wood-dark md:text-4xl">
                {menu.heading}
              </h3>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label={menu.heading}>
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === 'all'}
                onClick={() => setActiveCategory('all')}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  activeCategory === 'all'
                    ? 'bg-forest text-snow'
                    : 'bg-secondary/70 text-wood-dark hover:bg-secondary'
                }`}
              >
                {menu.allTab}
              </button>
              {menu.categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                    activeCategory === category.id
                      ? 'bg-forest text-snow'
                      : 'bg-secondary/70 text-wood-dark hover:bg-secondary'
                  }`}
                >
                  {category.title}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`mt-8 grid gap-x-12 gap-y-10 ${
              activeCategory === 'all' ? 'lg:grid-cols-2' : 'grid-cols-1'
            }`}
          >
            {visibleCategories.map((category) => {
              const Icon = categoryIcons[category.id]
              return (
                <div key={category.id}>
                  <div className="flex items-center gap-3 border-b border-wood/30 pb-3">
                    <Icon className="size-5 text-forest" aria-hidden="true" />
                    <h4 className="font-serif text-2xl font-medium text-wood-dark">
                      {category.title}
                    </h4>
                  </div>

                  <ul
                    className={`mt-4 divide-y divide-border/60 ${
                      activeCategory !== 'all' ? 'grid gap-x-10 md:grid-cols-2 md:divide-y-0' : ''
                    }`}
                  >
                    {category.items.map((item) => (
                      <li
                        key={item.name}
                        className={`flex items-baseline justify-between gap-4 py-3 ${
                          activeCategory !== 'all' ? 'border-b border-border/60' : ''
                        }`}
                      >
                        <div>
                          <p className="font-medium leading-snug text-wood-dark">{item.name}</p>
                          {item.description ? (
                            <p className="mt-0.5 text-xs italic leading-relaxed text-muted-foreground">
                              {item.description}
                            </p>
                          ) : null}
                        </div>
                        <span className="shrink-0 font-serif text-lg font-semibold tabular-nums text-forest">
                          {item.price}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
