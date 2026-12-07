'use client'

import { ArrowUpRight, Footprints, House, MapPin, Mountain, Pill, ShoppingBasket, TrainFront, Waves } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { SectionHeading } from './section-heading'

const copy = {
  uk: {
    eyebrow: 'Поруч із нами',
    title: 'Що поруч із GREEN LAND',
    text: 'Цікаві місця, корисні сервіси та природні локації Поляниці й Буковеля. Відкрийте маршрут, щоб побачити актуальну відстань і час у дорозі.',
    route: 'Маршрут, відстань і час у Google Maps',
    map: 'Відкрити карту найближчих місць',
    mapTitle: 'Карта GREEN LAND та місць поблизу',
    note: 'Час і відстань залежать від обраного маршруту, стану доріг і сезону. Google Maps показує актуальні дані після відкриття маршруту.',
    places: [
      { name: 'Гірськолижний курорт Буковель', detail: 'Підйомники, лижні траси, прокат спорядження та розваги протягом року.', destination: 'Bukovel ski resort, Polyanytsya', kind: 'resort' },
      { name: 'Озеро Молодості', detail: 'Прогулянкова зона біля води та літній відпочинок у Буковелі.', destination: 'Lake of Youth, Bukovel', kind: 'water' },
      { name: 'Гуцул Ленд', detail: 'Етнопарк із гуцульською культурою, тваринами та сімейними активностями.', destination: 'Hutsul Land, Bukovel', kind: 'nature' },
      { name: 'Перевернута Хата', detail: 'Незвичайна атракція, де інтер’єр і предмети облаштовані догори дриґом.', destination: 'Upside Down House, Bukovel, Polyanytsya, Ukraine', kind: 'house' },
      { name: 'Аптека поруч', detail: 'Аптека на вул. Подина, за рогом від магазину «Мрія».', destination: '48.3480604,24.4433409', kind: 'pharmacy' },
      { name: 'Магазин «Мрія»', detail: 'Продуктовий магазин: вул. Карпатська, 208Б, Поляниця.', destination: '48.347858,24.4434454', kind: 'shop' },
      { name: 'Залізнична зупинка Татарів-Буковель', detail: 'Найближча залізнична зупинка для прибуття потягом; далі можна скористатися трансфером або таксі.', destination: 'Tatariv-Bukovel railway station, Tatariv, Ukraine', kind: 'train' },
    ],
  },
  en: {
    eyebrow: 'Nearby',
    title: 'What’s near GREEN LAND',
    text: 'Places to explore, useful services and natural spots around Polyanytsia and Bukovel. Open a route to see current distance and travel time.',
    route: 'Route, distance & time in Google Maps',
    map: 'Open nearby places map',
    mapTitle: 'Map of GREEN LAND and nearby places',
    note: 'Distance and travel time depend on the route, road conditions and season. Google Maps shows current details when you open a route.',
    places: [
      { name: 'Bukovel ski resort', detail: 'Ski lifts, slopes, equipment rental and year-round activities.', destination: 'Bukovel ski resort, Polyanytsya', kind: 'resort' },
      { name: 'Lake of Youth', detail: 'A lakeside walking area and summer recreation spot in Bukovel.', destination: 'Lake of Youth, Bukovel', kind: 'water' },
      { name: 'Hutsul Land', detail: 'An ethnopark showcasing Hutsul culture, animals and family activities.', destination: 'Hutsul Land, Bukovel', kind: 'nature' },
      { name: 'Upside Down House', detail: 'An unusual attraction with an interior and furnishings turned upside down.', destination: 'Upside Down House, Bukovel, Polyanytsya, Ukraine', kind: 'house' },
      { name: 'Nearby pharmacy', detail: 'Pharmacy on Podyna Street, around the corner from Mriya store.', destination: '48.3480604,24.4433409', kind: 'pharmacy' },
      { name: 'Mriya grocery store', detail: 'Grocery store at 208B Karpatska Street, Polyanytsia.', destination: '48.347858,24.4434454', kind: 'shop' },
      { name: 'Tatariv-Bukovel railway stop', detail: 'The nearest rail stop; continue by transfer or taxi.', destination: 'Tatariv-Bukovel railway station, Tatariv, Ukraine', kind: 'train' },
    ],
  },
  ro: {
    eyebrow: 'În apropiere',
    title: 'Ce se află lângă GREEN LAND',
    text: 'Locuri de vizitat, servicii utile și obiective naturale din Polianiția și Bukovel. Deschideți ruta pentru distanța și durata actualizate.',
    route: 'Rută, distanță și timp în Google Maps',
    map: 'Deschideți harta locurilor din apropiere',
    mapTitle: 'Harta GREEN LAND și a locurilor din apropiere',
    note: 'Distanța și durata depind de traseu, starea drumurilor și sezon. Google Maps afișează datele actuale la deschiderea rutei.',
    places: [
      { name: 'Stațiunea de schi Bukovel', detail: 'Instalații de transport pe cablu, pârtii, închirieri și activități pe tot parcursul anului.', destination: 'Bukovel ski resort, Polyanytsya', kind: 'resort' },
      { name: 'Lacul Tinereții', detail: 'Zonă de promenadă lângă apă și agrement de vară.', destination: 'Lake of Youth, Bukovel', kind: 'water' },
      { name: 'Hutsul Land', detail: 'Parc etnografic cu tradiții huțule și activități pentru familii.', destination: 'Hutsul Land, Bukovel', kind: 'nature' },
      { name: 'Casa răsturnată', detail: 'O atracție neobișnuită, cu interiorul și obiectele amenajate cu susul în jos.', destination: 'Upside Down House, Bukovel, Polyanytsya, Ukraine', kind: 'house' },
      { name: 'Farmacie în apropiere', detail: 'Farmacie pe strada Podyna, după colț de magazinul Mriya.', destination: '48.3480604,24.4433409', kind: 'pharmacy' },
      { name: 'Magazinul Mriya', detail: 'Magazin alimentar pe strada Karpatska 208B, Polianiția.', destination: '48.347858,24.4434454', kind: 'shop' },
      { name: 'Stația feroviară Tatariv-Bukovel', detail: 'Cea mai apropiată stație pentru sosirea cu trenul.', destination: 'Tatariv-Bukovel railway station, Tatariv, Ukraine', kind: 'train' },
    ],
  },
  md: {
    eyebrow: 'În apropiere',
    title: 'Ce se află lângă GREEN LAND',
    text: 'Locuri de vizitat, servicii utile și obiective naturale din Polianiția și Bukovel. Deschideți ruta pentru distanța și durata actualizate.',
    route: 'Rută, distanță și timp în Google Maps',
    map: 'Deschideți harta locurilor din apropiere',
    mapTitle: 'Harta GREEN LAND și a locurilor din apropiere',
    note: 'Distanța și durata depind de traseu, starea drumurilor și sezon. Google Maps afișează datele actuale la deschiderea rutei.',
    places: [
      { name: 'Stațiunea de schi Bukovel', detail: 'Instalații de transport pe cablu, pârtii, închirieri și activități pe tot parcursul anului.', destination: 'Bukovel ski resort, Polyanytsya', kind: 'resort' },
      { name: 'Lacul Tinereții', detail: 'Zonă de promenadă lângă apă și agrement de vară.', destination: 'Lake of Youth, Bukovel', kind: 'water' },
      { name: 'Hutsul Land', detail: 'Parc etnografic cu tradiții huțule și activități pentru familii.', destination: 'Hutsul Land, Bukovel', kind: 'nature' },
      { name: 'Casa răsturnată', detail: 'O atracție neobișnuită, cu interiorul și obiectele amenajate cu susul în jos.', destination: 'Upside Down House, Bukovel, Polyanytsya, Ukraine', kind: 'house' },
      { name: 'Farmacie în apropiere', detail: 'Farmacie pe strada Podyna, după colț de magazinul Mriya.', destination: '48.3480604,24.4433409', kind: 'pharmacy' },
      { name: 'Magazinul Mriya', detail: 'Magazin alimentar pe strada Karpatska 208B, Polianiția.', destination: '48.347858,24.4434454', kind: 'shop' },
      { name: 'Stația feroviară Tatariv-Bukovel', detail: 'Cea mai apropiată stație pentru sosirea cu trenul.', destination: 'Tatariv-Bukovel railway station, Tatariv, Ukraine', kind: 'train' },
    ],
  },
  pl: {
    eyebrow: 'W pobliżu',
    title: 'Co znajduje się w pobliżu GREEN LAND',
    text: 'Ciekawe miejsca, przydatne usługi i atrakcje przyrodnicze w Polanicy i Bukowelu. Otwórz trasę, aby zobaczyć aktualną odległość i czas przejazdu.',
    route: 'Trasa, odległość i czas w Google Maps',
    map: 'Otwórz mapę pobliskich miejsc',
    mapTitle: 'Mapa GREEN LAND i pobliskich miejsc',
    note: 'Odległość i czas zależą od trasy, warunków drogowych i sezonu. Aktualne dane Google Maps są widoczne po otwarciu trasy.',
    places: [
      { name: 'Ośrodek narciarski Bukovel', detail: 'Wyciągi, trasy narciarskie, wypożyczalnie i atrakcje przez cały rok.', destination: 'Bukovel ski resort, Polyanytsya', kind: 'resort' },
      { name: 'Jezioro Młodości', detail: 'Spacerowa strefa nad wodą i letni wypoczynek.', destination: 'Lake of Youth, Bukovel', kind: 'water' },
      { name: 'Hutsul Land', detail: 'Park etnograficzny z kulturą Hucułów i atrakcjami rodzinnymi.', destination: 'Hutsul Land, Bukovel', kind: 'nature' },
      { name: 'Dom do góry nogami', detail: 'Niezwykła atrakcja z wnętrzem i wyposażeniem odwróconymi do góry nogami.', destination: 'Upside Down House, Bukovel, Polyanytsya, Ukraine', kind: 'house' },
      { name: 'Apteka w pobliżu', detail: 'Apteka przy ulicy Podyna, za rogiem od sklepu Mriya.', destination: '48.3480604,24.4433409', kind: 'pharmacy' },
      { name: 'Sklep Mriya', detail: 'Sklep spożywczy przy ulicy Karpackiej 208B w Polanicy.', destination: '48.347858,24.4434454', kind: 'shop' },
      { name: 'Przystanek kolejowy Tatariv-Bukovel', detail: 'Najbliższy przystanek kolejowy; dalsza podróż transferem lub taksówką.', destination: 'Tatariv-Bukovel railway station, Tatariv, Ukraine', kind: 'train' },
    ],
  },
} as const

const icons = { resort: Mountain, water: Waves, nature: Footprints, house: House, pharmacy: Pill, shop: ShoppingBasket, train: TrainFront } as const
const origin = '48.344518,24.431973'

export function NearbyPlaces() {
  const { locale } = useLanguage()
  const t = copy[locale]
  const mapLang = locale === 'md' ? 'ro' : locale
  const mriya = '48.347858,24.4434454'
  const pharmacy = '48.3480604,24.4433409'
  const mapSrc = `https://www.google.com/maps?q=${mriya}&z=17&hl=${mapLang}&output=embed`
  const overviewUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(pharmacy)}&waypoints=${encodeURIComponent(mriya)}&travelmode=driving`

  return (
    <section id="nearby" className="bg-[#f4f1e9] py-24 text-[#29372d] md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} text={t.text} />
        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-3">
            {t.places.map((place) => {
              const Icon = icons[place.kind]
              const route = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(place.destination)}&travelmode=driving`
              return (
                <article key={place.name} className="flex min-h-44 flex-col rounded-2xl border border-[#29372d]/10 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="rounded-xl bg-[#e9eee5] p-2.5 text-[#506b4d]">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-semibold leading-snug">{place.name}</h3>
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#647066]">{place.detail}</p>
                  <a href={route} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#506b4d] hover:text-[#29372d]">
                    {t.route}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </article>
              )
            })}
          </div>
          <div className="flex flex-col gap-4 lg:col-span-2">
            <div className="min-h-80 flex-1 overflow-hidden rounded-2xl border border-[#29372d]/10 bg-white">
              <iframe src={mapSrc} title={t.mapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="size-full min-h-80" />
            </div>
            <a href={overviewUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#354a39] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#26382b]">
              <MapPin className="size-4" aria-hidden="true" />
              {locale === 'uk' ? 'Маршрут: GREEN LAND → Мрія → аптека' : locale === 'pl' ? 'Trasa: GREEN LAND → Mriya → apteka' : 'Route: GREEN LAND → Mriya → pharmacy'}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <p className="text-xs leading-relaxed text-[#647066]">{t.note}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
