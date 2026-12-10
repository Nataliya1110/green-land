import type { Metadata } from 'next'
import type { Locale } from '@/lib/i18n'
import { routePageTranslations } from '@/lib/routes-i18n'
import { MapPin, Clock, Mountain, Footprints, Car, Lightbulb } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { BookingModal } from '@/components/booking-modal'
import { SectionHeading } from '@/components/section-heading'
import { siteUrl, shareImage } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Маршрути та цікаві місця поблизу Шале Green Land',
  description: 'Ідеї для відпочинку, прогулянок і подорожей поблизу шале GREEN LAND у Поляниці та Буковелі.',
  alternates: {
    canonical: '/routes',
    languages: {
      uk: `${siteUrl}/routes`,
      en: `${siteUrl}/en/routes`,
      ro: `${siteUrl}/ro/routes`,
      'ro-MD': `${siteUrl}/md/routes`,
      pl: `${siteUrl}/pl/routes`,
      'x-default': `${siteUrl}/routes`,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'uk_UA',
    siteName: 'GREEN LAND',
    title: 'Маршрути та цікаві місця поблизу Шале Green Land',
    description: 'Ідеї для відпочинку, прогулянок і подорожей поблизу шале GREEN LAND у Поляниці та Буковелі.',
    url: `${siteUrl}/routes`,
    images: [{ url: shareImage, alt: 'GREEN LAND — сімейне шале у Карпатах' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Маршрути та цікаві місця поблизу Шале Green Land',
    description: 'Ідеї для відпочинку, прогулянок і подорожей поблизу шале GREEN LAND у Поляниці та Буковелі.',
    images: [shareImage],
  },
}

const groups = [
  {
    number: '01',
    startIndex: 1,
    title: 'Поряд із курортом Буковель: від легкого вайбу до чистого адреналіну',
    items: [
      ['Курорт Буковель (траси, підйомники та оглядові панорами)', 'Орієнтовно 3–5 км · 8–15 хв автомобілем', 'Узимку тут усе зрозуміло: лижі, сноуборд і щирі спроби красиво загальмувати перед кафе. А в теплу пору року підйомники працюють як ліфт до найкращих панорам Карпат — піднявся, подихав хмарами, випив каву на вершині і спустився без жодної крепатури.'],
      ['Тролей (зіплайн у Буковелі)', 'Орієнтовно 3–4 км · 8–15 хв автомобілем', 'Якщо ходити ногами по горах здається занадто повільним варіантом — лети. Це швидкісний спуск натягнутим тросом над схилами курорту: вітер у вухах, краєвид на мільйон і легке відчуття, що ти супергерой, тільки зі страховкою.'],
      ['Родельбан Speed Fun', 'Орієнтовно 3–4 км · 8–15 хв автомобілем', 'Американські гірки, але посеред карпатського лісу і з власним важелем гальм. Хочеш — мчиш із вітерцем на віражах, хочеш — пригальмовуєш на поворотах, щоб роздивитися гори. Ідеально заходить і дорослим, і дітям.'],
      ['Прогулянки на квадроциклах (Поляниця та околиці)', 'Орієнтовно 1–5 км до точок старту · 5–15 хв автомобілем; поїздка триває від 1 до кількох годин', 'Для тих, хто любить карпатські лісові дороги з характером. Сідаєш на квадроцикл у супроводі інструктора, підкорюєш підйоми та оглядові точки, а повертаєшся з блиском в очах і легким карпатським «засмагою» з пилу чи бризок.'],
      ['Познайомитися з хаскі та проїхатися на нартах («Хаскі-хаус»)', 'Орієнтовно 3–4 км · 8–15 хв автомобілем', 'У місцевому «Хаскі-хаусі» живуть неймовірно контактні та енергійні сибірські хаскі, у яких батарейки, здається, ніколи не сідають. Можна просто прийти пообійматися й зробити сто кадрів для соцмереж, а взимку — вирушити в прогулянку лісом на собачих упряжках. Ці пухнасті двигуни обожнюють бігти по снігу, і їхній щирий захват миттєво змушує забути про будь-які дорослі проблеми.'],
      ['Перезавантажитися у карпатських чанах', 'Орієнтовно 0–5 км · 2–15 хв автомобілем (залежно від комплексу)', 'Класика карпатського релаксу: сидиш у величезному чавунному чані з гарячою водою на хвої та запашних травах просто неба, милуєшся горами, а потім — пірнаєш у крижану купіль. Після такого контрасту м’язи кажуть «дякую», а мозок остаточно перемикається в режим відпустки.'],
      ['Озеро Молодості', 'Орієнтовно 3–5 км · 10–15 хв автомобілем', 'Місце для неквапливих прогулянок, коли хочеться просто пройтися вздовж води, зловити гарне світло на заході сонця і вдати, що ти нікуди не поспішаєш.'],
      ['Етнопарк «Гуцул Ленд»', 'Орієнтовно 4–5 км · 10–15 хв автомобілем', 'Тут можна зазирнути у справжні давні гуцульські хати, спробувати себе в народних ремеслах і погладити місцевих пухнастих мешканців контактного зоопарку. Чудова пауза між активними розвагами, де цікаво і дітям, і дорослим.'],
      ['Аквапарк MAVKA', 'Орієнтовно 4–5 км · 10–15 хв автомобілем', 'Запасний (або основний!) план на випадок, якщо за вікном снігопад чи дощ, а душа вимагає тепла, басейнів і водних гірок. Після цілого дня на морозі — справжній телепорт у літо.'],
    ],
  },
  {
    number: '02',
    startIndex: 10,
    title: 'Піші маршрути для тих, кому хочеться заробити вечерю чесно',
    items: [
      ['Гора Хом’як', 'До старту стежок 5–12 км · 10–25 хв автомобілем; трекінг туди й назад — 4–6 год', 'Один із найулюбленіших одноденних маршрутів біля Поляниці. Спочатку йдеш затишним карпатським лісом, а ближче до вершини долаєш кам’яні розсипи — зате нагорі відкриваються такі панорами Горган, що одразу забуваєш про кожен крок угору.'],
      ['Гора Синяк', 'До підніжжя/старту маршруту 3–6 км · 10–15 хв автомобілем; підйом і повернення — 4–6 год або довше', 'Сусідка Хом’яка просто біля Буковеля (1665 м) для поціновувачів справжніх гірських краєвидів. Стежка веде крізь хвойний ліс на відкритий кам’янистий хребет із видом на сусідні вершини та курортну долину. Приємний бонус — маршрут легко поєднати з прогулянкою до полонини Хом’яків.'],
      ['Водоспад Женецький Гук (біля Татарова)', 'До КПП / початку прогулянкової дороги 14–16 км · 25–30 хв автомобілем; пішки до водоспаду — 1–1,5 год в один бік', 'Якщо на штурм вершин настрій ще не дозрів, але красивої природи дуже хочеться. Прогулянка лісовою дорогою вздовж гірської річки приводить до потужного й дуже фотогенічного водоспаду — свіже повітря, шум води і жодного екстриму.'],
    ],
  },
  {
    number: '03',
    startIndex: 13,
    title: 'Ідеї поїздок на пів дня або цілий день, коли кортить змінити картинку',
    items: [
      ['Яремче — класика з карпатським колоритом', 'Орієнтовно 30–35 км · 40–50 хв автомобілем', 'Затишне місто неподалік, куди приємно вирватися на кілька годин: прогулятися біля водоспаду Пробій, поторгуватися за теплі вовняні шкарпетки й сувеніри та влаштувати ґрунтовну дегустацію баношу й грибної юшки.'],
      ['Парк легенд «Ґедзьо» (Яремче, вул. І. Петраша, 6А)', 'Орієнтовно 30–35 км · 40–50 хв автомобілем', 'Казкове містечко неподалік водоспаду Пробій із будиночками, наче зі сторінок фентезі, фотозонами, інтерактивними локаціями та міні-зоопарком. Діти там пропадають надовго, а дорослі з не меншим азартом фотографуються біля кожних круглих дверцят.'],
      ['Равликова ферма «Mons snail» (Делятин, вул. Тараса Шевченка, 132)', 'Орієнтовно 40–45 км · 55–65 хв автомобілем', 'Несподіваний гастрономічний поворот у карпатській мандрівці! Неподалік Яремче можна заїхати на справжню равликову ферму, послухати, як живуть ці неспішні створіння, і продегустувати делікатеси у різних соусах. Зручно поєднати з поїздкою в Яремче — головне, заздалегідь уточнити графік роботи.'],
      ['Сходження на Говерлу (рівень «просунутий турист», на цілий день)', 'До бази «Заросляк» близько 30–35 км · 50–65 хв автомобілем; підйом і спуск — 4,5–6,5 год', 'Головний бос українських Карпат — 2061 метр над рівнем моря. Варіант для тих, хто впевнений у своїх ногах, готовий виїхати з шале вдосвіта і провести в горах цілий день. Враження залишаються на все життя, але гора любить підготовлених: без трекінгового взуття, запасу води та вітровки сюди краще не сунутися.'],
    ],
  },
]

const startAddress = 'Шале Green Land, вул. Росиш, 648-В, Поляниця, Україна'
const directionsLabel = {
  uk: 'Прокласти маршрут у Google Maps',
  en: 'Get directions in Google Maps',
  ro: 'Deschide ruta în Google Maps',
  md: 'Deschide ruta în Google Maps',
  pl: 'Wyznacz trasę w Google Maps',
} as const

const reminders = [
  ['Гори мають свій графік', 'Навіть якщо зранку світить сонце, після обіду погода на вершинах може передумати — у походи вирушай у першій половині дня.'],
  ['Взуття вирішує все', 'Кросівки з гладкою підошвою залиш для кав’ярень, а на стежки до водоспадів чи вершин бери зручне взуття з хорошим зчепленням.'],
  ['Тримайся маркованих стежок і зарядженого павербанка', 'Щоб єдиними пригодами в поїздці були гарні фото й приємна втома ввечері біля теплого чаю в шале.'],
]

export default function NearbyRoutesPage({ locale = 'uk' }: { locale?: Locale }) {
  const copy = locale === 'uk' ? null : routePageTranslations[locale]
  const displayGroups = copy
    ? copy.groups.map((group, index) => ({
        number: groups[index].number,
        startIndex: groups[index].startIndex,
        title: group.title,
        items: group.items.map((item) => [item.title, item.distance, item.description] as [string, string, string]),
      }))
    : groups
  const displayReminders = copy
    ? copy.reminders.map((item) => [item.title, item.text] as [string, string])
    : reminders

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-background pb-16 pt-36 md:pt-44">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-4xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-wood">{copy?.eyebrow ?? 'GREEN LAND · ПОЛЯНИЦЯ · БУКОВЕЛЬ'}</p>
            <h1 className="font-serif text-4xl font-medium leading-tight text-wood-dark md:text-6xl">
              {copy?.title ?? 'Маршрути та цікаві місця поблизу Шале Green Land'}
            </h1>
            <p className="mt-7 text-lg leading-relaxed text-muted-foreground">
              {copy?.intro ?? 'Буковель давно переріс статус просто «місця, де люди добровільно падають у сніг за великі гроші». Це живий, пульсуючий простір серед Карпат, де кожен знайде свій ритм: від шаленого драйву на висоті понад тисячу метрів до медитативного спокою в гарячому чані, де ти почуваєшся головним інгредієнтом карпатського супу.'}
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              {copy ? copy.intro2 : <>Ось добірка ідей, як перетворити поїздку сюди на справжню пригоду (і не збожеволіти від свіжого повітря). З <strong className="text-foreground">Шале Green Land</strong> (вулиця Росиш, 648 В, Поляниця) до більшості локацій рукою подати, тож обирай настрій дня і вперед!</>}
            </p>
          </div>

          <div className="mt-14 flex flex-wrap gap-3 text-sm text-wood-dark">
            <span className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2"><MapPin className="size-4 text-wood" /> {copy?.start ?? 'Старт: Шале Green Land'}</span>
            <span className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2"><Car className="size-4 text-wood" /> {copy?.car ?? 'Автомобільні маршрути'}</span>
            <span className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2"><Footprints className="size-4 text-wood" /> {copy?.walk ?? 'Піші прогулянки'}</span>
          </div>

          <section className="mt-12 overflow-hidden rounded-3xl border border-border bg-card shadow-sm" aria-label="Карта маршрутів">
            <div className="p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-wood">GREEN LAND · GOOGLE MAPS</p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-wood-dark md:text-4xl">
                {copy?.mapTitle ?? 'Карта локацій і маршрутів'}
              </h2>
              <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                {copy?.mapText ?? 'На карті — район Поляниці, Буковеля та навколишніх Карпат. Для кожної локації нижче є окреме посилання Google Maps з маршрутом від Шале Green Land.'}
              </p>
            </div>
            <iframe
              title="Карта Поляниці, Буковеля та околиць"
              src="https://www.google.com/maps?q=48.344518,24.4319733&z=11&hl=uk&output=embed"
              width="100%"
              height="460"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full border-0"
              allowFullScreen
            />
          </section>

          <div className="mt-16 space-y-20">
            {displayGroups.map((group) => (
              <section key={group.number} aria-labelledby={`group-${group.number}`}>
                <div className="mb-8 flex items-start gap-5">
                  <span className="font-serif text-4xl text-wood/60">{group.number}</span>
                  <div>
                    <h2 id={`group-${group.number}`} className="font-serif text-3xl font-medium leading-tight text-wood-dark md:text-4xl">{group.title}</h2>
                  </div>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  {group.items.map(([title, distance, description], index) => (
                    <article key={title} className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-7">
                      <div className="flex items-start gap-3">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-forest/10 font-semibold text-forest">{String(group.startIndex + index).padStart(2, '0')}</span>
                        <h3 className="font-serif text-2xl font-medium leading-snug text-wood-dark">{title}</h3>
                      </div>
                      <p className="mt-5 flex items-start gap-2 text-sm font-semibold leading-relaxed text-forest">
                        <Clock className="mt-0.5 size-4 shrink-0" /> {distance}
                      </p>
                      <p className="mt-4 leading-relaxed text-muted-foreground">{description}</p>
                      <a
                        href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(startAddress)}&destination=${encodeURIComponent(title)}&travelmode=driving`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-forest underline-offset-4 transition-colors hover:underline"
                      >
                        <MapPin className="size-4" aria-hidden="true" />
                        {directionsLabel[locale]}
                      </a>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <aside className="mt-20 rounded-3xl bg-wood-dark p-7 text-snow md:p-10">
            <h2 className="font-serif text-3xl font-medium md:text-4xl">{copy?.important ?? 'Важливо перед поїздкою'}</h2>
            <p className="mt-4 leading-relaxed text-snow/75">
              {copy?.importantText ?? 'Відстані та час у дорозі вказані орієнтовно для поїздки автомобілем від Шале Green Land, вул. Росиш, 648 В, Поляниця, і можуть змінюватися через стан гірських доріг, сезон, погоду та завантаженість трас.'}
            </p>
          </aside>

          <section className="mt-20">
            <SectionHeading eyebrow={copy?.tipsEyebrow ?? 'Поради гостям'} title={copy?.tipsTitle ?? 'Дружні нагадування перед стартом із Шале Green Land'} />
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {displayReminders.map(([title, text]) => (
                <article key={title} className="rounded-2xl border border-border bg-card p-6">
                  <Lightbulb className="mb-4 size-6 text-wood" aria-hidden="true" />
                  <h3 className="font-serif text-xl font-semibold text-wood-dark">{title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
                </article>
              ))}
            </div>
          </section>

          <div className="mt-20 rounded-3xl bg-forest px-7 py-10 text-center text-snow md:px-12">
            <Mountain className="mx-auto mb-4 size-8 text-[#a8cc5c]" aria-hidden="true" />
            <h2 className="font-serif text-3xl font-medium md:text-4xl">{copy?.ctaTitle ?? 'Плануй свою карпатську пригоду'}</h2>
            <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-snow/80">{copy?.ctaText ?? 'Після насиченого дня на маршрутах повертайся до затишку, тепла дерева та відпочинку в GREEN LAND.'}</p>
            <a href={locale === "uk" ? "/#rooms" : `/${locale}#rooms`} className="mt-7 inline-flex rounded-full bg-snow px-7 py-3 font-semibold text-wood-dark transition-colors hover:bg-[#e7dccb]">{copy?.ctaButton ?? 'Обрати проживання'}</a>
          </div>
        </div>
      </main>
      <SiteFooter />
      <BookingModal />
    </>
  )
}
