import Image from 'next/image'
import { ArrowDown, MapPin } from 'lucide-react'
import { links } from '@/lib/site'

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh items-end overflow-hidden bg-wood-dark">
      <Image
        src="/media/photo-4.jpg"
        alt="Сонячне проміння проходить крізь зелені ялини карпатського лісу"
        fill
        priority
        sizes="100vw"
        className="animate-slow-zoom object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-wood-dark/35 via-wood-dark/10 to-wood-dark/75" />
      <div className="hero-sunrays" aria-hidden="true" />
      <div className="hero-leaves" aria-hidden="true" />
      <div className="hero-wildlife" aria-hidden="true">
        <svg className="hero-deer hero-deer-one" viewBox="0 0 240 150" fill="none">
          <g fill="#201d15" stroke="#201d15" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="112" cy="72" rx="48" ry="22" />
            <path d="M145 67 Q158 42 169 35 L185 39 Q178 57 168 78 L151 83Z" />
            <ellipse cx="188" cy="35" rx="17" ry="12" />
            <path d="M199 31 Q207 28 212 33 L207 40 L194 41Z" />
            <path d="M177 26 L169 13 L174 24 L181 8 L180 27 M190 24 L195 8 L193 27 L204 15 L197 31" fill="none" strokeWidth="3" />
            <path d="M76 83 L68 119 L74 120 L88 87 M103 89 L101 128 L108 128 L116 89 M137 87 L143 124 L150 124 L148 83 M154 79 L168 112 L174 110 L166 74" strokeWidth="7" />
            <path d="M64 66 Q48 57 42 68 Q54 77 70 75Z" />
            <path d="M185 30 L179 21 L184 31 M198 29 L204 20 L201 33" />
          </g>
        </svg>
        <svg className="hero-deer hero-deer-two" viewBox="0 0 240 150" fill="none">
          <g fill="#201d15" stroke="#201d15" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="112" cy="72" rx="48" ry="22" />
            <path d="M145 67 Q158 42 169 35 L185 39 Q178 57 168 78 L151 83Z" />
            <ellipse cx="188" cy="35" rx="17" ry="12" />
            <path d="M199 31 Q207 28 212 33 L207 40 L194 41Z" />
            <path d="M177 26 L169 13 L174 24 L181 8 L180 27 M190 24 L195 8 L193 27 L204 15 L197 31" fill="none" strokeWidth="3" />
            <path d="M76 83 L68 119 L74 120 L88 87 M103 89 L101 128 L108 128 L116 89 M137 87 L143 124 L150 124 L148 83 M154 79 L168 112 L174 110 L166 74" strokeWidth="7" />
            <path d="M64 66 Q48 57 42 68 Q54 77 70 75Z" />
          </g>
        </svg>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-32 md:px-8 md:pb-28">
        <p className="mb-5 flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-snow/85">
          <MapPin className="size-4" aria-hidden="true" />
          Буковель · Українські Карпати
        </p>
        <h1 className="max-w-4xl text-balance font-serif text-5xl font-medium leading-[1.02] text-snow md:text-7xl lg:text-8xl">
          Тиша гір, запах лісу і тепло дерева
        </h1>
        <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-snow/85">
          GREEN LAND — невелике сімейне шале серед карпатської природи. Місце, де прокидаються з видом на гори, зустрічають
          світанки й повертаються до себе.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href={links.booking}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-snow px-7 py-3.5 font-medium text-wood-dark transition-colors hover:bg-[#e7dccb]"
          >
            Забронювати відпочинок
          </a>
          <a
            href="#about"
            className="flex items-center gap-2 rounded-full border border-snow/40 px-7 py-3.5 text-snow transition-colors hover:bg-snow/10"
          >
            Дізнатись більше
            <ArrowDown className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
