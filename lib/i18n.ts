export type Locale = 'uk' | 'en' | 'ro' | 'md' | 'pl'

export const locales: { code: Locale; short: string; label: string; htmlLang: string }[] = [
  { code: 'uk', short: 'UA', label: 'Українська', htmlLang: 'uk' },
  { code: 'en', short: 'EN', label: 'English', htmlLang: 'en' },
  { code: 'ro', short: 'RO', label: 'Română', htmlLang: 'ro' },
  { code: 'md', short: 'MD', label: 'Moldovenească', htmlLang: 'ro-MD' },
  { code: 'pl', short: 'PL', label: 'Polski', htmlLang: 'pl' },
]

export interface SiteContent {
  meta: {
    title: string
    description: string
  }
  topBar: {
    localTime: string
    airTemp: string
    locationName: string
    feelsLike: string
    timeTitle: string
    weatherTitle: string
    forecastLabel: string
    forecastTitle: string
    forecastUnavailable: string
    forecastLocale: string
    languageLabel: string
    conditions: {
      clear: string
      'partly-cloudy': string
      cloudy: string
      fog: string
      rain: string
      snow: string
      storm: string
      unknown: string
    }
  }
  nav: {
    about: string
    rooms: string
    retreats: string
    restaurant: string
    transfer: string
    gallery: string
    faq: string
    location: string
    contacts: string
    routes: string
    giftCertificates: string
  }
  header: {
    mainNavAria: string
    mobileNavAria: string
    book: string
    openMenu: string
    closeMenu: string
  }
  hero: {
    imageAlt: string
    location: string
    title: string
    subtitle: string
    ctaBook: string
    ctaMore: string
  }
  about: {
    eyebrow: string
    title: string
    text: string
    values: { title: string; text: string }[]
    houseAlt: string
    guestAlt: string
    statText: string
  }
  rooms: {
    eyebrow: string
    title: string
    text: string
    cta: string
    promoEyebrow: string
    promoTitle: string
    promoText: string
    promoHighlights: [string, string, string]
    promoVideoAria: string
    promoCta: string
    items: {
      image: string
      alt: string
      title: string
      text: string
      features: string[]
    }[]
  }
  retreats: {
    eyebrow: string
    title: string
    text: string
    imageAlt: string
    quote: string
    formats: { title: string; text: string }[]
    cta: string
  }
  restaurant: {
    eyebrow: string
    title: string
    text: string
    imageAlts: [string, string, string]
    hoursTitle: string
    hoursValue: string
    orderTitle: string
    orderTextPrefix: string
    orderTextSuffix: string
    breakfastNoteTitle: string
    breakfastNoteText: string
    meals: { title: string; text: string }[]
  }
  transfer: {
    eyebrow: string
    title: string
    text: string
    points: [string, string, string]
    cta: string
    note: string
  }
  gallery: {
    eyebrow: string
    title: string
    text: string
    videoAria: string
    promoEyebrow: string
    promoTitle: string
    promoText: string
    promoHighlights: [string, string, string]
    promoVideoAria: string
    promoPlayAria: string
    promoPauseAria: string
    promoUnmuteAria: string
    promoMuteAria: string
    promoCta: string
    promoTiktok: string
    photoAlts: [string, string, string, string, string, string]
  }
  location: {
    eyebrow: string
    title: string
    text: string
    address: string
    cta: string
    mapTitle: string
  }
  footer: {
    tagline: string
    navAria: string
    sectionsHeading: string
    contactsHeading: string
    socialsHeading: string
    directLabel: string
    directHandle: string
    copyrightSuffix: string
  }
  birdSound: {
    activeLabel: string
    inactiveLabel: string
    turnOffAria: string
    turnOnAria: string
  }
}

export const translations: Record<Locale, SiteContent> = {
  uk: {
    meta: {
      title: 'GREEN LAND — сімейне шале у Буковелі',
      description:
        'Затишне сімейне шале GREEN LAND у Буковелі: відпочинок серед природи, вид на Карпати, ретрити для йогів і психологів, ресторан та трансфер.',
    },
    topBar: {
      localTime: 'Місцевий час:',
      airTemp: 'Повітря:',
      locationName: 'Поляниця',
      feelsLike: 'Відчувається як',
      timeTitle: 'Місцевий час у Поляниці (Буковель)',
      weatherTitle: 'Поточна температура повітря у Поляниці',
      forecastLabel: '3 дні',
      forecastTitle: 'Прогноз на 3 дні · Поляниця',
      forecastUnavailable: 'Прогноз тимчасово недоступний',
      forecastLocale: 'uk-UA',
      languageLabel: 'Мова сайту',
      conditions: {
        clear: 'Ясно',
        'partly-cloudy': 'Мінлива хмарність',
        cloudy: 'Хмарно',
        fog: 'Туман',
        rain: 'Дощ',
        snow: 'Сніг',
        storm: 'Гроза',
        unknown: 'Погода',
      },
    },
    nav: {
      about: 'Про нас',
      rooms: 'Шале',
      retreats: 'Ретрити',
      restaurant: 'Ресторан',
      transfer: 'Трансфер',
      gallery: 'Галерея',
      faq: 'Запитання',
      location: 'Як дістатись',
      contacts: 'Контакти',
      routes: 'Маршрути',
      giftCertificates: 'Подарункові сертифікати',
    },
    header: {
      mainNavAria: 'Головна навігація',
      mobileNavAria: 'Мобільна навігація',
      book: 'Забронювати',
      openMenu: 'Відкрити меню',
      closeMenu: 'Закрити меню',
    },
    hero: {
      imageAlt: 'Панорама засніжених Карпат і ялинових лісів Буковеля',
      location: 'Буковель · Українські Карпати',
      title: 'Тиша гір, запах лісу і тепло дерева',
      subtitle:
        'GREEN LAND — невелике сімейне шале серед карпатської природи. Місце, де прокидаються з видом на гори, зустрічають світанки й повертаються до себе.',
      ctaBook: 'Забронювати відпочинок',
      ctaMore: 'Дізнатись більше',
    },
    about: {
      eyebrow: 'Про GREEN LAND',
      title: 'Шале, створене для релаксу серед природи',
      text: 'Ми побудували GREEN LAND як місце спокою: натуральне дерево, теплий текстиль, великі вікна й тиша, яку порушує лише спів птахів. Тут легко перезавантажитись, провести час з родиною та відчути єднання з природою.',
      values: [
        { title: 'Вид на гори', text: 'Панорамні вікна з краєвидами Карпат просто з ліжка.' },
        { title: 'Світанки й заходи', text: 'Тераси та балкони, де час сповільнюється.' },
        { title: 'Ліс поруч', text: 'Прогулянки стежками, гриби та чисте гірське повітря.' },
        { title: 'Сімейна атмосфера', text: 'Тихе, затишне місце для відпочинку з дітьми.' },
      ],
      houseAlt: 'Дерев\u2019яне шале GREEN LAND з темним дахом серед високої трави',
      guestAlt: 'Гостя з чашкою чаю біля панорамного вікна з видом на гори',
      statText: 'натуральне дерево та карпатське повітря',
    },
    rooms: {
      eyebrow: 'Проживання',
      title: 'Дерев\u2019яні шале з панорамними вікнами',
      text: 'Кожен номер оздоблений натуральним деревом і відкриває вид на гори, ліс або світанок.',
      cta: 'Забронювати в Instagram Direct',
      items: [
        {
          image: '/media/photo-12.jpg',
          alt: 'Двоповерховий номер з дерев\u2019яними сходами та панорамним вікном на гори',
          title: 'Шале з мансардою',
          text: 'Високі стелі, трикутне вікно в небо, другий ярус для сну та власний балкон з видом на Карпати.',
          features: ['Балкон з краєвидом', 'Міні-кухня', 'Для сім\u2019ї з дітьми'],
        },
        {
          image: '/media/photo-10.jpg',
          alt: 'Затишний номер з дерев\u2019яними стінами, двоспальним ліжком і столиком біля вікна',
          title: 'Номер «Сонячний»',
          text: 'Тепле дерево, м\u2019який текстиль і ранкове сонце крізь великі вікна. Ідеально для пари.',
          features: ['Двоспальне ліжко', 'Вихід на терасу', 'Чайна зона'],
        },
        {
          image: '/media/photo-14.jpg',
          alt: 'Мансардна спальня з двома ліжками та вікном у даху',
          title: 'Мансардна спальня',
          text: 'Окремі ліжка під дерев\u2019яним дахом і вікно в небо — щоб засинати під зорями.',
          features: ['Два окремі ліжка', 'Мансардне вікно', 'Тиша й затишок'],
        },
      ],
      promoEyebrow: 'Ранок у Буковелі · 07:59',
      promoTitle: 'За крок до схилів — прокидайтесь у настрої катання',
      promoText: 'М\u2019яка білизна, панорамне вікно у засніжені гори й відчуття свободи ще до відкриття витягів о 8:00. Забронюйте шале з мансардою для зимових вихідних, які запам\u2019ятаються надовго.',
      promoHighlights: [
        'Власний балкон із сонцем на схили Карпат',
        'Зручне розміщення до 4 гостей з дітьми',
        'Гарячий сніданок і затишок після катання',
      ],
      promoVideoAria: 'Ранкове відео сноубордистки у шале з мансардою GREEN LAND перед відкриттям трас у Буковелі',
      promoCta: 'Перевірити вільні дати в Direct',
    },
    retreats: {
      eyebrow: 'Ретрити та групи',
      title: 'Простір для йогів, психологів і всіх, хто шукає себе',
      text: 'Ми радо приймаємо ведучих ретритів: зала з панорамним вікном, тиша, харчування для групи та допомога з організацією трансферу.',
      imageAlt: 'Практика підтримки на дошках Садху у дерев\u2019яній залі ретриту з панорамним видом на зелені Карпати',
      quote: '«Тут легко чути себе — гори роблять половину роботи»',
      formats: [
        {
          title: 'Йога-ретрити',
          text: 'Практики на світанку з видом на гори, медитації та дихальні вправи у тиші лісу.',
        },
        {
          title: 'Психологічні групи',
          text: 'Затишний простір для терапевтичних зустрічей, кіл підтримки та трансформаційних програм.',
        },
        {
          title: 'Єднання з природою',
          text: 'Прогулянки лісом, збір грибів і трав, повільні ранки та справжній цифровий детокс.',
        },
      ],
      cta: 'Обговорити ретрит',
    },
    restaurant: {
      eyebrow: 'Ресторан',
      title: 'Затишний ресторан для всієї родини',
      text: 'Замовляйте сніданок, обід та вечерю — ми готуємо з любов\u2019ю та подаємо в залі з дерев\u2019яними стінами або на терасі з панорамою Карпат.',
      imageAlts: [
        'Яйця бенедикт із лососем та чорним кунжутом і млинці з ягодами на дерев\u2019яному столі GREEN LAND',
        'Гостя за сніданком із сирниками та лососем біля вікна ресторану з видом на Карпати',
        'Ягідний напій, що наливається з графина поруч зі сніданком у ресторані GREEN LAND',
      ],
      hoursTitle: 'Працює щодня',
      hoursValue: 'з 09:00 до 20:00',
      orderTitle: 'Замовлення',
      orderTextPrefix: 'за телефоном',
      orderTextSuffix: 'або безпосередньо в залі',
      breakfastNoteTitle: 'Сніданки',
      breakfastNoteText: 'бажано замовляти звечора',
      meals: [
        { title: 'Сніданок', text: 'Свіжа випічка, брускети, сирники та ароматна кава з видом на гори.' },
        { title: 'Обід', text: 'Домашні страви карпатської та європейської кухні з місцевих продуктів.' },
        { title: 'Вечеря', text: 'Теплі вечори у затишній залі або на терасі під зоряним небом.' },
      ],
    },
    transfer: {
      eyebrow: 'Трансфер',
      title: 'Доберетесь легко — ми подбаємо про дорогу',
      text: 'За додаткову плату організуємо трансфер до GREEN LAND та назад. Просто напишіть нам дату й місце зустрічі.',
      points: [
        'Зустрінемо на вокзалі та доставимо до шале',
        'Комфортно для родин з дітьми та груп ретриту',
        'Час і маршрут узгоджуємо заздалегідь',
      ],
      cta: 'Замовити трансфер',
      note: 'Послуга надається за додаткову плату',
    },
    gallery: {
      eyebrow: 'Атмосфера',
      title: 'Прокидатися з видом на гори',
      text: 'Кілька моментів із життя GREEN LAND — більше в нашому Instagram і TikTok.',
      videoAria: 'Відео з території шале GREEN LAND',
      promoEyebrow: 'Відеоогляд шале',
      promoTitle: 'Більше, ніж просто готель у Буковелі',
      promoText: 'За 20 секунд — вся атмосфера GREEN LAND: засніжені краєвиди з вікон, ранкова йога в дерев\u2019яній залі, прогулянки на санях, домашні сніданки та гойдалка над Карпатами.',
      promoHighlights: [
        'Панорамні вікна номерів і зала для ретритів',
        'Кінні прогулянки та карпатська гойдалка поруч',
        'Затишний ресторан і тепло натурального дерева',
      ],
      promoVideoAria: 'Рекламне відео шале GREEN LAND у Буковелі',
      promoPlayAria: 'Відтворити відео',
      promoPauseAria: 'Призупинити відео',
      promoUnmuteAria: 'Увімкнути звук відео',
      promoMuteAria: 'Вимкнути звук відео',
      promoCta: 'Забронювати в Instagram Direct',
      promoTiktok: 'Дивитись у TikTok',
      photoAlts: [
        'Захід сонця над горами з вікна спальні',
        'Дитина зустрічає світанок біля вікна шале',
        'Сонце крізь ялиновий ліс поруч із шале',
        'Затишний куточок з гітарою біля вікна з видом на осінній ліс',
        'Панорамні двері на балкон з видом на гори',
        'Інтер\u2019єр шале GREEN LAND',
      ],
    },
    location: {
      eyebrow: 'Розташування',
      title: 'Шале Green Land, Буковель',
      text: 'Ми розташовані на схилі серед луків і ялинових лісів, неподалік від курорту Буковель — тихо, але все поруч.',
      address: 'Україна, Поляниця, вул. Росиш, 648-В, 78593',
      cta: 'Прокласти маршрут',
      mapTitle: 'Карта: шале Green Land у Буковелі',
    },
    footer: {
      tagline: 'Сімейне шале у Буковелі для спокійного відпочинку, ретритів і єднання з природою.',
      navAria: 'Навігація у футері',
      sectionsHeading: 'Розділи',
      contactsHeading: 'Контакти',
      socialsHeading: 'Бронювання та соцмережі',
      directLabel: 'Instagram Direct',
      directHandle: 'Забронювати в дірект',
      copyrightSuffix: 'GREEN LAND Bukovel. Звук: спів птахів, Wikimedia Commons.',
    },
    birdSound: {
      activeLabel: 'Спів птахів',
      inactiveLabel: 'Увімкнути спів птахів',
      turnOffAria: 'Вимкнути спів птахів',
      turnOnAria: 'Увімкнути спів птахів',
    },
  },

  en: {
    meta: {
      title: 'GREEN LAND — Family Chalet in Bukovel',
      description:
        'Cozy family chalet GREEN LAND in Bukovel: peaceful rest in nature, Carpathian mountain views, yoga & psychology retreats, restaurant and transfer.',
    },
    topBar: {
      localTime: 'Local time:',
      airTemp: 'Air temp:',
      locationName: 'Polianytsia',
      feelsLike: 'Feels like',
      timeTitle: 'Local time in Polianytsia (Bukovel)',
      weatherTitle: 'Current air temperature in Polianytsia',
      forecastLabel: '3 days',
      forecastTitle: '3-day forecast · Polianytsia',
      forecastUnavailable: 'Forecast temporarily unavailable',
      forecastLocale: 'en-GB',
      languageLabel: 'Site language',
      conditions: {
        clear: 'Clear',
        'partly-cloudy': 'Partly cloudy',
        cloudy: 'Cloudy',
        fog: 'Fog',
        rain: 'Rain',
        snow: 'Snow',
        storm: 'Storm',
        unknown: 'Weather',
      },
    },
    nav: {
      about: 'About',
      rooms: 'Chalets',
      retreats: 'Retreats',
      restaurant: 'Restaurant',
      transfer: 'Transfer',
      gallery: 'Gallery',
      faq: 'FAQ',
      location: 'Location',
      contacts: 'Contacts',
      routes: 'Nearby routes',
      giftCertificates: 'Gift certificates',
    },
    header: {
      mainNavAria: 'Main navigation',
      mobileNavAria: 'Mobile navigation',
      book: 'Book Now',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      imageAlt: 'Panorama of snowy Carpathian Mountains and spruce forests in Bukovel',
      location: 'Bukovel · Ukrainian Carpathians',
      title: 'Mountain silence, forest scent and warm wood',
      subtitle:
        'GREEN LAND is a cozy family chalet surrounded by Carpathian nature. A place to wake up with mountain views, greet the sunrise and reconnect with yourself.',
      ctaBook: 'Book Your Stay',
      ctaMore: 'Learn More',
    },
    about: {
      eyebrow: 'About GREEN LAND',
      title: 'A chalet crafted for calm relaxation in nature',
      text: 'We built GREEN LAND as a sanctuary of peace: natural timber, soft textiles, panoramic windows and silence broken only by birdsong. Here it is effortless to unwind, spend quality time with family and feel close to nature.',
      values: [
        { title: 'Mountain views', text: 'Panoramic windows opening onto the Carpathians right from bed.' },
        { title: 'Sunrises & sunsets', text: 'Terraces and balconies where time gently slows down.' },
        { title: 'Forest nearby', text: 'Woodland trails, wild mushrooms and crisp mountain air.' },
        { title: 'Family warmth', text: 'A quiet, welcoming retreat ideal for holidays with children.' },
      ],
      houseAlt: 'Timber GREEN LAND chalet with a dark roof nestled among tall grass',
      guestAlt: 'Guest enjoying a cup of tea by a panoramic mountain-view window',
      statText: 'natural timber & pure Carpathian air',
    },
    rooms: {
      eyebrow: 'Accommodation',
      title: 'Wooden chalets with panoramic windows',
      text: 'Every room is finished in natural wood and opens onto mountain ridges, forest or sunrise.',
      cta: 'Book via Instagram Direct',
      items: [
        {
          image: '/media/photo-12.jpg',
          alt: 'Two-level chalet room with wooden stairs and a panoramic mountain window',
          title: 'Loft Chalet',
          text: 'High ceilings, a triangular skylight window, a cozy sleeping loft and a private balcony overlooking the Carpathians.',
          features: ['Scenic balcony', 'Kitchenette', 'Great for families'],
        },
        {
          image: '/media/photo-10.jpg',
          alt: 'Cozy wooden room with a double bed and breakfast table by the window',
          title: 'Sunny Room',
          text: 'Warm timber, soft textiles and morning sunlight pouring through tall windows. Ideal for couples.',
          features: ['Double bed', 'Terrace access', 'Tea & coffee corner'],
        },
        {
          image: '/media/photo-14.jpg',
          alt: 'Attic bedroom with twin beds and a skylight window',
          title: 'Attic Bedroom',
          text: 'Separate beds beneath a timber roof and a sky window — fall asleep under the stars.',
          features: ['Two single beds', 'Skylight window', 'Peace & quiet'],
        },
      ],
      promoEyebrow: 'Bukovel Morning · 07:59',
      promoTitle: 'Wake up ready for first tracks in the Loft Chalet',
      promoText: 'Crisp striped bedding, sunlight streaming through the panoramic mountain window and effortless ski-morning energy before the 8:00 lifts open. Reserve your Loft Chalet dates while weekends are open.',
      promoHighlights: [
        'Private sunny balcony facing snowy Carpathian peaks',
        'Two-level space ideal for up to 4 guests or families',
        'Warm timber comfort and hot breakfast after the slopes',
      ],
      promoVideoAria: 'Morning story video of a snowboarder inside the GREEN LAND Loft Chalet before slopes open in Bukovel',
      promoCta: 'Check Available Dates in Direct',
    },
    retreats: {
      eyebrow: 'Retreats & Groups',
      title: 'A space for yoga teachers, psychologists and seekers',
      text: 'We warmly host retreat leaders: a sunlit hall with panoramic forest views, group dining and assistance with transfer logistics.',
      imageAlt: 'Mindful support practice on Sadhu boards inside the wooden retreat hall with panoramic green Carpathian mountain views',
      quote: '“It is easy to hear yourself here — the mountains do half the work”',
      formats: [
        {
          title: 'Yoga retreats',
          text: 'Sunrise practices overlooking the peaks, meditation and breathwork in forest stillness.',
        },
        {
          title: 'Psychology groups',
          text: 'An intimate, safe setting for therapeutic workshops, support circles and transformational programs.',
        },
        {
          title: 'Reconnect with nature',
          text: 'Forest walks, foraging herbs and mushrooms, unhurried mornings and a true digital detox.',
        },
      ],
      cta: 'Discuss a Retreat',
    },
    restaurant: {
      eyebrow: 'Restaurant',
      title: 'A cozy family restaurant',
      text: 'Order breakfast, lunch and dinner — we cook with love and serve in our timber dining hall or on the terrace overlooking the Carpathians.',
      imageAlts: [
        'Eggs Benedict with smoked salmon and black sesame alongside berry crepes at GREEN LAND',
        'Guest enjoying breakfast with syrnyky and salmon by the restaurant window overlooking the Carpathians',
        'Pouring a berry drink from a glass carafe next to a fresh breakfast plate at GREEN LAND',
      ],
      hoursTitle: 'Open daily',
      hoursValue: '09:00 – 20:00',
      orderTitle: 'Orders',
      orderTextPrefix: 'by phone',
      orderTextSuffix: 'or directly in the dining hall',
      breakfastNoteTitle: 'Breakfasts',
      breakfastNoteText: 'preferably ordered the evening before',
      meals: [
        { title: 'Breakfast', text: 'Fresh pastries, bruschetta, syrnyky and aromatic coffee with mountain views.' },
        { title: 'Lunch', text: 'Homestyle Carpathian and European dishes prepared with local ingredients.' },
        { title: 'Dinner', text: 'Warm evenings in our cozy dining room or on the terrace under the stars.' },
      ],
    },
    transfer: {
      eyebrow: 'Transfer',
      title: 'Arrive effortlessly — we handle the road',
      text: 'For an additional fee we arrange private transfers to GREEN LAND and back. Just message us your date and arrival details.',
      points: [
        'We will meet you at the train station and bring you to the chalet',
        'Comfortable for families with children and retreat groups',
        'Time and route arranged in advance',
      ],
      cta: 'Request Transfer',
      note: 'Provided for an additional fee',
    },
    gallery: {
      eyebrow: 'Atmosphere',
      title: 'Waking up to mountain views',
      text: 'A few moments from life at GREEN LAND — see more on our Instagram and TikTok.',
      videoAria: 'Video from the GREEN LAND chalet grounds',
      promoEyebrow: 'Chalet Video Tour',
      promoTitle: 'More than just a hotel in Bukovel',
      promoText: 'See the full GREEN LAND experience in 20 seconds: snowy mountain panoramas from your bed, morning yoga in the timber hall, sleigh rides, cozy breakfasts and the Carpathian swing.',
      promoHighlights: [
        'Panoramic chalet windows and sunlit yoga hall',
        'Horse sleigh rides and mountain swing nearby',
        'Warm timber restaurant and homemade breakfasts',
      ],
      promoVideoAria: 'Promotional video of GREEN LAND Chalet in Bukovel',
      promoPlayAria: 'Play video',
      promoPauseAria: 'Pause video',
      promoUnmuteAria: 'Unmute video',
      promoMuteAria: 'Mute video',
      promoCta: 'Book via Instagram Direct',
      promoTiktok: 'Watch on TikTok',
      photoAlts: [
        'Sunset over the mountains seen from the bedroom window',
        'Child greeting the sunrise beside the chalet window',
        'Sunlight filtering through the spruce forest next to the chalet',
        'Cozy guitar corner by a window overlooking the autumn forest',
        'Panoramic balcony doors opening toward the mountains',
        'Interior of the GREEN LAND chalet',
      ],
    },
    location: {
      eyebrow: 'Location',
      title: 'Green Land Chalet, Bukovel',
      text: 'Set on a quiet hillside among meadows and spruce forests near Bukovel resort — peaceful, yet close to everything.',
      address: 'Ukraine, Polianytsia, 648-V Rosysh St, 78593',
      cta: 'Get Directions',
      mapTitle: 'Map: Green Land Chalet in Bukovel',
    },
    footer: {
      tagline: 'A family chalet in Bukovel for peaceful rest, retreats and connection with nature.',
      navAria: 'Footer navigation',
      sectionsHeading: 'Sections',
      contactsHeading: 'Contacts',
      socialsHeading: 'Booking & Socials',
      directLabel: 'Instagram Direct',
      directHandle: 'Message to book',
      copyrightSuffix: 'GREEN LAND Bukovel. Audio: birdsong, Wikimedia Commons.',
    },
    birdSound: {
      activeLabel: 'Birdsong',
      inactiveLabel: 'Play birdsong',
      turnOffAria: 'Turn off birdsong',
      turnOnAria: 'Turn on birdsong',
    },
  },

  ro: {
    meta: {
      title: 'GREEN LAND — Cabană de familie în Bukovel',
      description:
        'Cabană de familie primitoare GREEN LAND în Bukovel: odihnă în natură, vedere spre Munții Carpați, retreaturi de yoga și psihologie, restaurant și transfer.',
    },
    topBar: {
      localTime: 'Ora locală:',
      airTemp: 'Aer:',
      locationName: 'Polianița',
      feelsLike: 'Se simte ca',
      timeTitle: 'Ora locală în Polianița (Bukovel)',
      weatherTitle: 'Temperatura actuală a aerului în Polianița',
      forecastLabel: '3 zile',
      forecastTitle: 'Prognoza pe 3 zile · Polianița',
      forecastUnavailable: 'Prognoza nu este disponibilă momentan',
      forecastLocale: 'ro-RO',
      languageLabel: 'Limba site-ului',
      conditions: {
        clear: 'Senin',
        'partly-cloudy': 'Parțial noros',
        cloudy: 'Noros',
        fog: 'Ceață',
        rain: 'Ploaie',
        snow: 'Ninsoare',
        storm: 'Furtună',
        unknown: 'Vreme',
      },
    },
    nav: {
      about: 'Despre noi',
      rooms: 'Cabane',
      retreats: 'Retreaturi',
      restaurant: 'Restaurant',
      transfer: 'Transfer',
      gallery: 'Galerie',
      faq: 'Întrebări',
      location: 'Locație',
      contacts: 'Contacte',
      routes: 'Trasee în apropiere',
      giftCertificates: 'Certificate cadou',
    },
    header: {
      mainNavAria: 'Navigare principală',
      mobileNavAria: 'Navigare mobilă',
      book: 'Rezervă',
      openMenu: 'Deschide meniul',
      closeMenu: 'Închide meniul',
    },
    hero: {
      imageAlt: 'Panoramă cu Munții Carpați înzăpeziți și pădurile de molid din Bukovel',
      location: 'Bukovel · Carpații Ucraineni',
      title: 'Liniștea munților, miros de pădure și căldura lemnului',
      subtitle:
        'GREEN LAND este o cabană de familie primitoare, înconjurată de natura Carpaților. Un loc unde te trezești cu vedere la munți, întâmpini răsăriturile și te regăsești.',
      ctaBook: 'Rezervă vacanța',
      ctaMore: 'Află mai multe',
    },
    about: {
      eyebrow: 'Despre GREEN LAND',
      title: 'O cabană creată pentru relaxare în mijlocul naturii',
      text: 'Am construit GREEN LAND ca un refugiu al liniștii: lemn natural, textile calde, ferestre mari și o pace tulburată doar de cântecul păsărilor. Aici te deconectezi ușor, petreci timp cu familia și simți apropierea de natură.',
      values: [
        { title: 'Vedere la munți', text: 'Ferestre panoramice spre Carpați chiar din pat.' },
        { title: 'Răsărituri și apusuri', text: 'Terase și balcoane unde timpul încetinește.' },
        { title: 'Pădurea aproape', text: 'Plimbări pe poteci, ciuperci și aer curat de munte.' },
        { title: 'Atmosferă de familie', text: 'Un loc liniștit și sigur pentru vacanțe cu copiii.' },
      ],
      houseAlt: 'Cabana din lemn GREEN LAND cu acoperiș închis, printre ierburi înalte',
      guestAlt: 'Oaspete cu o ceașcă de ceai lângă fereastra panoramică spre munți',
      statText: 'lemn natural și aer curat de munte',
    },
    rooms: {
      eyebrow: 'Cazare',
      title: 'Cabane din lemn cu ferestre panoramice',
      text: 'Fiecare cameră este finisată cu lemn natural și oferă priveliști spre munți, pădure sau răsărit.',
      cta: 'Rezervă în Instagram Direct',
      items: [
        {
          image: '/media/photo-12.jpg',
          alt: 'Cameră pe două niveluri cu scară din lemn și fereastră panoramică spre munți',
          title: 'Cabană cu mansardă',
          text: 'Tavane înalte, fereastră triunghiulară spre cer, al doilea nivel de dormit și balcon propriu spre Carpați.',
          features: ['Balcon cu priveliște', 'Mini-bucătărie', 'Ideal pentru familii'],
        },
        {
          image: '/media/photo-10.jpg',
          alt: 'Cameră primitoare din lemn cu pat dublu și măsuță lângă fereastră',
          title: 'Camera «Însorită»',
          text: 'Lemn cald, textile moi și lumina dimineții prin ferestre generoase. Perfectă pentru cupluri.',
          features: ['Pat dublu', 'Ieșire pe terasă', 'Zonă de ceai'],
        },
        {
          image: '/media/photo-14.jpg',
          alt: 'Dormitor la mansardă cu două paturi și fereastră în acoperiș',
          title: 'Dormitor la mansardă',
          text: 'Paturi separate sub acoperișul de lemn și fereastră spre cer — pentru a adormi sub stele.',
          features: ['Două paturi separate', 'Fereastră de mansardă', 'Liniște și confort'],
        },
      ],
      promoEyebrow: 'Dimineața în Bukovel · 07:59',
      promoTitle: 'Treziți-vă pregătiți pentru prima coborâre pe pârtie',
      promoText: 'Lenjerie moale, soare de munte prin fereastra panoramică și energie de vacanță chiar înainte de deschiderea telescaunelor la 8:00. Rezervați cabana cu mansardă pentru un weekend de iarnă memorabil.',
      promoHighlights: [
        'Balcon propriu cu vedere însorită spre Carpații înzăpeziți',
        'Spațiu pe două niveluri pentru familii sau grupuri',
        'Mic dejun cald și relaxare în lemn natural după schi',
      ],
      promoVideoAria: 'Video de dimineață cu o snowboarderă în cabana cu mansardă GREEN LAND înainte de deschiderea pârtiilor',
      promoCta: 'Verificați datele disponibile în Direct',
    },
    retreats: {
      eyebrow: 'Retreaturi și grupuri',
      title: 'Un spațiu pentru yoga, psihologi și cei care se caută pe sine',
      text: 'Găzduim cu drag organizatori de retreaturi: sală cu fereastră panoramică, liniște, mese pentru grup și sprijin pentru transfer.',
      imageAlt: 'Practică de sprijin pe plăci Sadhu în sala din lemn pentru retreaturi cu vedere panoramică spre Carpații verzi',
      quote: '«Aici este ușor să te auzi — munții fac jumătate din muncă»',
      formats: [
        {
          title: 'Retreaturi de yoga',
          text: 'Practici la răsărit cu vedere la munți, meditații și exerciții de respirație în liniștea pădurii.',
        },
        {
          title: 'Grupuri psihologice',
          text: 'Un cadru intim pentru întâlniri terapeutice, cercuri de sprijin și programe transformaționale.',
        },
        {
          title: 'Conexiune cu natura',
          text: 'Plimbări prin pădure, cules de plante și ciuperci, dimineți lente și detox digital autentic.',
        },
      ],
      cta: 'Discută un retreat',
    },
    restaurant: {
      eyebrow: 'Restaurant',
      title: 'Un restaurant primitor pentru întreaga familie',
      text: 'Comandați micul dejun, prânzul și cina — gătim cu drag și servim în sala cu pereți din lemn sau pe terasa cu panoramă spre Carpați.',
      imageAlts: [
        'Ouă Benedict cu somon și susan negru alături de clătite cu fructe de pădure la GREEN LAND',
        'Oaspete la micul dejun cu brânzoaice și somon lângă fereastra restaurantului cu vedere spre Carpați',
        'Băutură de fructe de pădure turnată din carafă lângă farfuria cu micul dejun la GREEN LAND',
      ],
      hoursTitle: 'Deschis zilnic',
      hoursValue: 'de la 09:00 la 20:00',
      orderTitle: 'Comenzi',
      orderTextPrefix: 'la telefon',
      orderTextSuffix: 'sau direct în sală',
      breakfastNoteTitle: 'Micul dejun',
      breakfastNoteText: 'se recomandă comandarea de cu seară',
      meals: [
        { title: 'Mic dejun', text: 'Produse de patiserie proaspete, bruschete, brânzoaice și cafea aromată cu vedere la munți.' },
        { title: 'Prânz', text: 'Preparate de casă din bucătăria carpatică și europeană, din ingrediente locale.' },
        { title: 'Cină', text: 'Seri calde în sala confortabilă sau pe terasă, sub cerul înstelat.' },
      ],
    },
    transfer: {
      eyebrow: 'Transfer',
      title: 'Ajungeți ușor — ne ocupăm noi de drum',
      text: 'Contra cost, organizăm transfer până la GREEN LAND și înapoi. Scrieți-ne data și ora sosirii.',
      points: [
        'Vă întâmpinăm la gară și vă aducem la cabană',
        'Confortabil pentru familii cu copii și grupuri de retreat',
        'Ora și traseul le stabilim din timp',
      ],
      cta: 'Comandă transfer',
      note: 'Serviciu disponibil contra cost',
    },
    gallery: {
      eyebrow: 'Atmosferă',
      title: 'Să te trezești cu munții în față',
      text: 'Câteva momente din viața GREEN LAND — mai multe pe Instagram și TikTok.',
      videoAria: 'Video de pe teritoriul cabanei GREEN LAND',
      promoEyebrow: 'Tur video al cabanei',
      promoTitle: 'Mai mult decât un simplu hotel în Bukovel',
      promoText: 'În 20 de secunde, toată atmosfera GREEN LAND: priveliști înzăpezite de la fereastră, yoga de dimineață în sala de lemn, plimbări cu sania, mic dejun cald și leagănul din Carpați.',
      promoHighlights: [
        'Ferestre panoramice și sală luminoasă pentru retreaturi',
        'Plimbări cu caii și leagănul panoramic din apropiere',
        'Restaurant din lemn natural și mic dejun de casă',
      ],
      promoVideoAria: 'Video promoțional al cabanei GREEN LAND din Bukovel',
      promoPlayAria: 'Redă videoclipul',
      promoPauseAria: 'Pune pauză videoclipului',
      promoUnmuteAria: 'Pornește sunetul videoclipului',
      promoMuteAria: 'Oprește sunetul videoclipului',
      promoCta: 'Rezervă în Instagram Direct',
      promoTiktok: 'Vezi pe TikTok',
      photoAlts: [
        'Apus de soare peste munți văzut din fereastra dormitorului',
        'Copil admirând răsăritul lângă fereastra cabanei',
        'Raze de soare prin pădurea de molid de lângă cabană',
        'Colț confortabil cu chitară lângă fereastra spre pădurea de toamnă',
        'Uși panoramice spre balcon cu vedere la munți',
        'Interiorul cabanei GREEN LAND',
      ],
    },
    location: {
      eyebrow: 'Locație',
      title: 'Cabana Green Land, Bukovel',
      text: 'Suntem așezați pe o pantă liniștită printre pajiști și păduri de molid, aproape de stațiunea Bukovel.',
      address: 'Ucraina, Polianița, str. Rosîș, 648-V, 78593',
      cta: 'Traseu pe hartă',
      mapTitle: 'Hartă: Cabana Green Land în Bukovel',
    },
    footer: {
      tagline: 'Cabană de familie în Bukovel pentru odihnă liniștită, retreaturi și comuniune cu natura.',
      navAria: 'Navigare în subsol',
      sectionsHeading: 'Secțiuni',
      contactsHeading: 'Contacte',
      socialsHeading: 'Rezervări și rețele',
      directLabel: 'Instagram Direct',
      directHandle: 'Scrieți pentru rezervare',
      copyrightSuffix: 'GREEN LAND Bukovel. Sunet: cântec de păsări, Wikimedia Commons.',
    },
    birdSound: {
      activeLabel: 'Cântec de păsări',
      inactiveLabel: 'Pornește cântecul păsărilor',
      turnOffAria: 'Oprește cântecul păsărilor',
      turnOnAria: 'Pornește cântecul păsărilor',
    },
  },

  md: {
    meta: {
      title: 'GREEN LAND — Cabană de familie în Bukovel',
      description:
        'Cabană de familie primitoare GREEN LAND în Bukovel: odihnă în natură, priveliște spre Carpați, retreaturi pentru yoga și psihologi, restaurant și transfer.',
    },
    topBar: {
      localTime: 'Ora locală:',
      airTemp: 'Aer:',
      locationName: 'Polianița',
      feelsLike: 'Se simte ca',
      timeTitle: 'Ora locală în Polianița (Bukovel)',
      weatherTitle: 'Temperatura aerului în Polianița',
      forecastLabel: '3 zile',
      forecastTitle: 'Prognoza pe 3 zile · Polianița',
      forecastUnavailable: 'Prognoza nu este disponibilă momentan',
      forecastLocale: 'ro-MD',
      languageLabel: 'Limba site-ului',
      conditions: {
        clear: 'Senin',
        'partly-cloudy': 'Parțial noros',
        cloudy: 'Înnorat',
        fog: 'Ceață',
        rain: 'Ploaie',
        snow: 'Ninsoare',
        storm: 'Furtună',
        unknown: 'Vreme',
      },
    },
    nav: {
      about: 'Despre noi',
      rooms: 'Cabane',
      retreats: 'Retreaturi',
      restaurant: 'Restaurant',
      transfer: 'Transfer',
      gallery: 'Galerie',
      faq: 'Întrebări',
      location: 'Cum ajungeți',
      contacts: 'Contacte',
      routes: 'Trasee în apropiere',
      giftCertificates: 'Certificate cadou',
    },
    header: {
      mainNavAria: 'Navigare principală',
      mobileNavAria: 'Navigare mobilă',
      book: 'Rezervați',
      openMenu: 'Deschide meniul',
      closeMenu: 'Închide meniul',
    },
    hero: {
      imageAlt: 'Panoramă cu Munții Carpați înzăpeziți și pădurile de brad din Bukovel',
      location: 'Bukovel · Carpații Ucraineni',
      title: 'Liniștea munților, miros de pădure și căldura lemnului',
      subtitle:
        'GREEN LAND este o cabană de familie primitoare, în mijlocul naturii Carpaților. Un loc unde vă treziți cu priveliște spre munți, întâlniți răsăriturile și vă regăsiți liniștea.',
      ctaBook: 'Rezervați odihna',
      ctaMore: 'Aflați mai multe',
    },
    about: {
      eyebrow: 'Despre GREEN LAND',
      title: 'Cabană creată pentru odihnă sufletească în natură',
      text: 'Am construit GREEN LAND ca pe un colț de pace: lemn natural, textile moi, ferestre mari și o liniște întreruptă doar de cântecul păsărilor. Aici vă odihniți ușor împreună cu familia și simțiți legătura vie cu natura.',
      values: [
        { title: 'Vedere spre munți', text: 'Ferestre panoramice cu priveliști ale Carpaților chiar din pat.' },
        { title: 'Răsărituri și apusuri', text: 'Terase și balcoane unde timpul curge mai încet.' },
        { title: 'Pădurea alături', text: 'Plimbări pe cărări, ciuperci și aer curat de munte.' },
        { title: 'Atmosferă de familie', text: 'Un loc liniștit și călduros pentru odihnă cu copiii.' },
      ],
      houseAlt: 'Cabana din lemn GREEN LAND cu acoperiș întunecat printre ierburi înalte',
      guestAlt: 'Oaspete cu o cană de ceai lângă fereastra panoramică cu vedere la munți',
      statText: 'lemn natural și aer curat din Carpați',
    },
    rooms: {
      eyebrow: 'Cazare',
      title: 'Cabane din lemn cu ferestre panoramice',
      text: 'Fiecare odaie este amenajată cu lemn natural și deschide priveliști spre munți, pădure sau răsărit.',
      cta: 'Rezervați în Instagram Direct',
      items: [
        {
          image: '/media/photo-12.jpg',
          alt: 'Cameră cu două niveluri, scară de lemn și fereastră panoramică spre munți',
          title: 'Cabană cu mansardă',
          text: 'Tavane înalte, fereastră triunghiulară spre cer, al doilea nivel de dormit și balcon propriu cu vedere la Carpați.',
          features: ['Balcon cu priveliște', 'Mini-bucătărie', 'Pentru familii cu copii'],
        },
        {
          image: '/media/photo-10.jpg',
          alt: 'Cameră confortabilă cu pereți de lemn, pat dublu și măsuță la fereastră',
          title: 'Camera «Însorită»',
          text: 'Lemn cald, textile moi și soarele de dimineață prin ferestre mari. Ideală pentru un cuplu.',
          features: ['Pat dublu', 'Ieșire pe terasă', 'Zonă pentru ceai'],
        },
        {
          image: '/media/photo-14.jpg',
          alt: 'Dormitor la mansardă cu două paturi și fereastră în acoperiș',
          title: 'Dormitor la mansardă',
          text: 'Paturi separate sub acoperișul de lemn și fereastră spre cer — ca să adormiți sub stele.',
          features: ['Două paturi separate', 'Fereastră în acoperiș', 'Liniște și confort'],
        },
      ],
      promoEyebrow: 'Dimineața în Bukovel · 07:59',
      promoTitle: 'Treziți-vă cu chef de schi chiar din cabana cu mansardă',
      promoText: 'Lenjerie proaspătă, raze de soare prin fereastra panoramică și atmosferă de vacanță chiar înainte ca pârtiile să se deschidă la 8:00. Rezervați din timp datele libere pentru weekend.',
      promoHighlights: [
        'Balcon propriu cu priveliște spre munții înzăpeziți',
        'Spațiu generos pe două niveluri pentru toată familia',
        'Dejun cald și confort din lemn natural după pârtie',
      ],
      promoVideoAria: 'Video cu o snowboarderă dimineața în cabana cu mansardă GREEN LAND din Bukovel',
      promoCta: 'Verificați datele libere în Direct',
    },
    retreats: {
      eyebrow: 'Retreaturi și grupuri',
      title: 'Spațiu pentru yoga, psihologi și toți cei care se caută pe sine',
      text: 'Primim cu bucurie organizatori de retreaturi: sală cu fereastră panoramică, liniște, mâncare pentru grup și ajutor la organizarea transferului.',
      imageAlt: 'Practică de susținere pe plăci Sadhu în sala din lemn pentru retreaturi cu vedere spre Carpații verzi',
      quote: '«Aici e ușor să te auzi pe tine — munții fac jumătate din lucru»',
      formats: [
        {
          title: 'Retreaturi de yoga',
          text: 'Practici în zori cu vedere spre munți, meditații și respirație conștientă în liniștea pădurii.',
        },
        {
          title: 'Grupuri psihologice',
          text: 'Un loc cald pentru întâlniri terapeutice, cercuri de susținere și programe de transformare.',
        },
        {
          title: 'Apropiere de natură',
          text: 'Plimbări prin pădure, cules de ierburi și ciuperci, dimineți tihnite și detox digital adevărat.',
        },
      ],
      cta: 'Discutați un retreat',
    },
    restaurant: {
      eyebrow: 'Restaurant',
      title: 'Restaurant primitor pentru toată familia',
      text: 'Comandați dejunul, prânzul și cina — gătim cu suflet și servim în sala cu pereți din lemn sau pe terasă cu priveliște spre Carpați.',
      imageAlts: [
        'Ouă Benedict cu somon și susan negru alături de clătite cu fructe de pădure la GREEN LAND',
        'Oaspete la dejun cu brânzoaice și somon lângă fereastra restaurantului cu priveliște spre Carpați',
        'Băutură de fructe de pădure turnată din carafă lângă bucatele proaspete la GREEN LAND',
      ],
      hoursTitle: 'Deschis zilnic',
      hoursValue: 'de la 09:00 până la 20:00',
      orderTitle: 'Comenzi',
      orderTextPrefix: 'la telefon',
      orderTextSuffix: 'sau direct în sală',
      breakfastNoteTitle: 'Dejunuri',
      breakfastNoteText: 'este de dorit să comandați de cu seară',
      meals: [
        { title: 'Dejun', text: 'Copturi proaspete, bruschete, brânzoaice și cafea aromată cu vedere spre munți.' },
        { title: 'Prânz', text: 'Bucate de casă din bucătăria carpatică și europeană, din produse locale.' },
        { title: 'Cină', text: 'Seri calde în sala confortabilă sau pe terasă sub cerul înstelat.' },
      ],
    },
    transfer: {
      eyebrow: 'Transfer',
      title: 'Ajungeți ușor — noi avem grijă de drum',
      text: 'Contra plată suplimentară organizăm transfer până la GREEN LAND și înapoi. Scrieți-ne data și ora sosirii.',
      points: [
        'Vă întâlnim la gară și vă aducem până la cabană',
        'Comod pentru familii cu copii și grupuri de retreat',
        'Ora și traseul le coordonăm din timp',
      ],
      cta: 'Comandați transfer',
      note: 'Serviciul se oferă contra plată suplimentară',
    },
    gallery: {
      eyebrow: 'Atmosferă',
      title: 'Să vă treziți cu munții în priviri',
      text: 'Câteva clipe din viața GREEN LAND — mai multe pe Instagram și TikTok.',
      videoAria: 'Video de pe teritoriul cabanei GREEN LAND',
      promoEyebrow: 'Prezentare video a cabanei',
      promoTitle: 'Mai mult decât un simplu hotel în Bukovel',
      promoText: 'În 20 de secunde — întreaga atmosferă GREEN LAND: priveliști de iarnă de la fereastră, yoga de dimineață în sala de lemn, plimbări cu sania, dejun cald și leagănul carpatic.',
      promoHighlights: [
        'Ferestre panoramice ale odăilor și sală pentru retreaturi',
        'Plimbări cu caii și leagăn cu priveliște spre munți',
        'Restaurant primitor și căldura lemnului natural',
      ],
      promoVideoAria: 'Video promoțional al cabanei GREEN LAND din Bukovel',
      promoPlayAria: 'Redați videoclipul',
      promoPauseAria: 'Opriți videoclipul',
      promoUnmuteAria: 'Porniți sunetul videoclipului',
      promoMuteAria: 'Opriți sunetul videoclipului',
      promoCta: 'Rezervați în Instagram Direct',
      promoTiktok: 'Urmăriți pe TikTok',
      photoAlts: [
        'Apus de soare peste munți din fereastra dormitorului',
        'Copil întâlnind răsăritul lângă fereastra cabanei',
        'Soarele printre brazii pădurii de lângă cabană',
        'Colțișor primitor cu chitară lângă fereastra spre pădurea de toamnă',
        'Uși panoramice spre balcon cu vedere la munți',
        'Interiorul cabanei GREEN LAND',
      ],
    },
    location: {
      eyebrow: 'Amplasare',
      title: 'Cabana Green Land, Bukovel',
      text: 'Suntem așezați pe o coastă liniștită printre pajiști și păduri de brad, aproape de stațiunea Bukovel.',
      address: 'Ucraina, Polianița, str. Rosîș, 648-V, 78593',
      cta: 'Construiți traseul',
      mapTitle: 'Hartă: Cabana Green Land în Bukovel',
    },
    footer: {
      tagline: 'Cabană de familie în Bukovel pentru odihnă liniștită, retreaturi și apropiere de natură.',
      navAria: 'Navigare în subsol',
      sectionsHeading: 'Compartimente',
      contactsHeading: 'Contacte',
      socialsHeading: 'Rezervări și rețele',
      directLabel: 'Instagram Direct',
      directHandle: 'Scrieți în Direct',
      copyrightSuffix: 'GREEN LAND Bukovel. Sunet: cântecul păsărilor, Wikimedia Commons.',
    },
    birdSound: {
      activeLabel: 'Cântec de păsări',
      inactiveLabel: 'Porniți cântecul păsărilor',
      turnOffAria: 'Opriți cântecul păsărilor',
      turnOnAria: 'Porniți cântecul păsărilor',
    },
  },

  pl: {
    meta: {
      title: 'GREEN LAND — Rodzinny domek w Bukowelu',
      description:
        'Przytulny rodzinny domek GREEN LAND w Bukowelu: wypoczynek wśród natury, widok na Karpaty, warsztaty jogi i psychologii, restauracja i transfer.',
    },
    topBar: {
      localTime: 'Czas lokalny:',
      airTemp: 'Powietrze:',
      locationName: 'Polanica',
      feelsLike: 'Odczuwalna',
      timeTitle: 'Czas lokalny w Polanicy (Bukowel)',
      weatherTitle: 'Aktualna temperatura powietrza w Polanicy',
      forecastLabel: '3 dni',
      forecastTitle: 'Prognoza na 3 dni · Polanica',
      forecastUnavailable: 'Prognoza chwilowo niedostępna',
      forecastLocale: 'pl-PL',
      languageLabel: 'Język strony',
      conditions: {
        clear: 'Bezchmurnie',
        'partly-cloudy': 'Częściowe zachmurzenie',
        cloudy: 'Pochmurno',
        fog: 'Mgła',
        rain: 'Deszcz',
        snow: 'Śnieg',
        storm: 'Burza',
        unknown: 'Pogoda',
      },
    },
    nav: {
      about: 'O nas',
      rooms: 'Domki',
      retreats: 'Warsztaty',
      restaurant: 'Restauracja',
      transfer: 'Transfer',
      gallery: 'Galeria',
      faq: 'Pytania',
      location: 'Dojazd',
      contacts: 'Kontakt',
      routes: 'Trasy w okolicy',
      giftCertificates: 'Vouchery prezentowe',
    },
    header: {
      mainNavAria: 'Nawigacja główna',
      mobileNavAria: 'Nawigacja mobilna',
      book: 'Zarezerwuj',
      openMenu: 'Otwórz menu',
      closeMenu: 'Zamknij menu',
    },
    hero: {
      imageAlt: 'Panorama ośnieżonych Karpat i lasów świerkowych w Bukowelu',
      location: 'Bukowel · Karpaty Ukraińskie',
      title: 'Cisza gór, zapach lasu i ciepło drewna',
      subtitle:
        'GREEN LAND to przytulny rodzinny domek wśród karpackiej przyrody. Miejsce, gdzie budzisz się z widokiem na góry, witasz wschody słońca i wracasz do siebie.',
      ctaBook: 'Zarezerwuj pobyt',
      ctaMore: 'Dowiedz się więcej',
    },
    about: {
      eyebrow: 'O GREEN LAND',
      title: 'Domek stworzony do relaksu wśród natury',
      text: 'Zbudowaliśmy GREEN LAND jako miejsce spokoju: naturalne drewno, ciepłe tkaniny, duże okna i cisza przerywana jedynie śpiewem ptaków. Łatwo tu odpocząć, spędzić czas z rodziną i poczuć bliskość natury.',
      values: [
        { title: 'Widok na góry', text: 'Panoramiczne okna z widokiem na Karpaty prosto z łóżka.' },
        { title: 'Wschody i zachody', text: 'Tarasy i balkony, na których czas zwalnia.' },
        { title: 'Las tuż obok', text: 'Spacery leśnymi ścieżkami, grzyby i czyste górskie powietrze.' },
        { title: 'Rodzinna atmosfera', text: 'Ciche, przytulne miejsce idealne na wypoczynek z dziećmi.' },
      ],
      houseAlt: 'Drewniany domek GREEN LAND z ciemnym dachem wśród wysokich traw',
      guestAlt: 'Gość z filiżanką herbaty przy panoramicznym oknie z widokiem na góry',
      statText: 'naturalnego drewna i karpackiego powietrza',
    },
    rooms: {
      eyebrow: 'Noclegi',
      title: 'Drewniane domki z panoramicznymi oknami',
      text: 'Każdy pokój wykończony jest naturalnym drewnem i otwiera widok na góry, las lub wschód słońca.',
      cta: 'Zarezerwuj na Instagram Direct',
      items: [
        {
          image: '/media/photo-12.jpg',
          alt: 'Dwupoziomowy pokój z drewnianymi schodami i panoramicznym oknem na góry',
          title: 'Domek z antresolą',
          text: 'Wysokie sufity, trójkątne okno w niebo, drugi poziom do spania i własny balkon z widokiem na Karpaty.',
          features: ['Balkon z widokiem', 'Aneks kuchenny', 'Dla rodzin z dziećmi'],
        },
        {
          image: '/media/photo-10.jpg',
          alt: 'Przytulny drewniany pokój z łóżkiem małżeńskim i stolikiem przy oknie',
          title: 'Pokój «Słoneczny»',
          text: 'Ciepłe drewno, miękkie tekstylia i poranne słońce przez duże okna. Idealny dla pary.',
          features: ['Łóżko małżeńskie', 'Wyjście na taras', 'Kącik herbaciany'],
        },
        {
          image: '/media/photo-14.jpg',
          alt: 'Sypialnia na poddaszu z dwoma łóżkami i oknem dachowym',
          title: 'Sypialnia na poddaszu',
          text: 'Dwa osobne łóżka pod drewnianym dachem i okno w niebo — by zasypiać pod gwiazdami.',
          features: ['Dwa osobne łóżka', 'Okno dachowe', 'Cisza i przytulność'],
        },
      ],
      promoEyebrow: 'Poranek w Bukowelu · 07:59',
      promoTitle: 'Obudź się w gotowości na pierwszy zjazd ze stoku',
      promoText: 'Świeża pościel, górskie słońce w panoramicznym oknie i narciarska energia jeszcze przed otwarciem wyciągów o 8:00. Zarezerwuj domek z antresolą na zimowy wyjazd, który zapamiętasz na długo.',
      promoHighlights: [
        'Własny balkon z widokiem na ośnieżone Karpaty',
        'Dwupoziomowa przestrzeń wygodna dla rodzin',
        'Ciepłe śniadanie i drewniany przytulny klimat po stoku',
      ],
      promoVideoAria: 'Poranne wideo ze snowboardzistką w domku z antresolą GREEN LAND przed otwarciem tras w Bukowelu',
      promoCta: 'Sprawdź wolne terminy w Direct',
    },
    retreats: {
      eyebrow: 'Retreaty i grupy',
      title: 'Przestrzeń dla joginów, psychologów i poszukujących spokoju',
      text: 'Serdecznie gościmy prowadzących warsztaty: sala z panoramicznym oknem, cisza, wyżywienie dla grupy i pomoc w organizacji transferu.',
      imageAlt: 'Praktyka wsparcia na deskach Sadhu w drewnianej sali warsztatowej z panoramicznym widokiem na zielone Karpaty',
      quote: '«Tutaj łatwo usłyszeć siebie — góry wykonują połowę pracy»',
      formats: [
        {
          title: 'Warsztaty jogi',
          text: 'Poranne praktyki z widokiem na góry, medytacje i ćwiczenia oddechowe w ciszy lasu.',
        },
        {
          title: 'Grupy psychologiczne',
          text: 'Kameralna przestrzeń na spotkania terapeutyczne, kręgi wsparcia i programy rozwojowe.',
        },
        {
          title: 'Bliskość z naturą',
          text: 'Leśne spacery, zbieranie ziół i grzybów, spokojne poranki i prawdziwy cyfrowy detoks.',
        },
      ],
      cta: 'Omów warsztat',
    },
    restaurant: {
      eyebrow: 'Restauracja',
      title: 'Przytulna restauracja dla całej rodziny',
      text: 'Zamów śniadanie, obiad i kolację — gotujemy z sercem i podajemy w drewnianej sali lub na tarasie z panoramą Karpat.',
      imageAlts: [
        'Jajka po benedyktyńsku z łososiem i czarnym sezamem oraz naleśniki z owocami w GREEN LAND',
        'Gość przy śniadaniu z serniczkami i łososiem przy oknie restauracji z widokiem na Karpaty',
        'Napój jagodowy nalewany z karafki obok talerza śniadaniowego w restauracji GREEN LAND',
      ],
      hoursTitle: 'Czynne codziennie',
      hoursValue: 'od 09:00 do 20:00',
      orderTitle: 'Zamówienia',
      orderTextPrefix: 'telefonicznie',
      orderTextSuffix: 'lub bezpośrednio na sali',
      breakfastNoteTitle: 'Śniadania',
      breakfastNoteText: 'najlepiej zamawiać wieczorem',
      meals: [
        { title: 'Śniadanie', text: 'Świeże wypieki, bruschetty, serniczki i aromatyczna kawa z widokiem na góry.' },
        { title: 'Obiad', text: 'Domowe dania kuchni karpackiej i europejskiej z lokalnych produktów.' },
        { title: 'Kolacja', text: 'Ciepłe wieczory w przytulnej sali lub na tarasie pod gwiaździstym niebem.' },
      ],
    },
    transfer: {
      eyebrow: 'Transfer',
      title: 'Dojedziesz bez trudu — zadbamy o drogę',
      text: 'Za dodatkową opłatą organizujemy transfer do GREEN LAND i z powrotem. Napisz do nas datę i miejsce spotkania.',
      points: [
        'Odbierzemy Cię z dworca kolejowego i dowieziemy do domku',
        'Wygodnie dla rodzin z dziećmi i grup warsztatowych',
        'Godzinę i trasę ustalamy z wyprzedzeniem',
      ],
      cta: 'Zamów transfer',
      note: 'Usługa świadczona za dodatkową opłatą',
    },
    gallery: {
      eyebrow: 'Atmosfera',
      title: 'Budzić się z widokiem na góry',
      text: 'Kilka chwil z życia GREEN LAND — więcej na naszym Instagramie i TikToku.',
      videoAria: 'Wideo z terenu domku GREEN LAND',
      promoEyebrow: 'Wideo prezentacja domku',
      promoTitle: 'Więcej niż zwykły hotel w Bukowelu',
      promoText: 'W 20 sekund cała atmosfera GREEN LAND: zimowe panoramy z okien, poranna joga w drewnianej sali, kuligi, domowe śniadania i karpacka huśtawka.',
      promoHighlights: [
        'Panoramiczne okna pokoi i sala na warsztaty',
        'Przejażdżki konne i górska huśtawka w pobliżu',
        'Przytulna restauracja i ciepło naturalnego drewna',
      ],
      promoVideoAria: 'Film promocyjny domku GREEN LAND w Bukowelu',
      promoPlayAria: 'Odtwórz wideo',
      promoPauseAria: 'Wstrzymaj wideo',
      promoUnmuteAria: 'Włącz dźwięk wideo',
      promoMuteAria: 'Wycisz wideo',
      promoCta: 'Zarezerwuj na Instagram Direct',
      promoTiktok: 'Zobacz na TikToku',
      photoAlts: [
        'Zachód słońca nad górami z okna sypialni',
        'Dziecko witające świt przy oknie domku',
        'Słońce przebijające się przez las świerkowy obok domku',
        'Przytulny kącik z gitarą przy oknie z widokiem na jesienny las',
        'Panoramiczne drzwi na balkon z widokiem na góry',
        'Wnętrze domku GREEN LAND',
      ],
    },
    location: {
      eyebrow: 'Lokalizacja',
      title: 'Domek Green Land, Bukowel',
      text: 'Znajdujemy się na spokojnym zboczu wśród łąk i lasów świerkowych, blisko kurortu Bukowel — cicho, a wszystko pod ręką.',
      address: 'Ukraina, Polanica, ul. Rosysz 648-W, 78593',
      cta: 'Wyznacz trasę',
      mapTitle: 'Mapa: Domek Green Land w Bukowelu',
    },
    footer: {
      tagline: 'Rodzinny domek w Bukowelu do spokojnego wypoczynku, warsztatów i bliskości natury.',
      navAria: 'Nawigacja w stopce',
      sectionsHeading: 'Sekcje',
      contactsHeading: 'Kontakt',
      socialsHeading: 'Rezerwacja i media',
      directLabel: 'Instagram Direct',
      directHandle: 'Napisz w Direct',
      copyrightSuffix: 'GREEN LAND Bukovel. Dźwięk: śpiew ptaków, Wikimedia Commons.',
    },
    birdSound: {
      activeLabel: 'Śpiew ptaków',
      inactiveLabel: 'Włącz śpiew ptaków',
      turnOffAria: 'Wyłącz śpiew ptaków',
      turnOnAria: 'Włącz śpiew ptaków',
    },
  },
}
