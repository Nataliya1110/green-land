import type { BookingFormatId } from './booking'
import type { Locale } from './i18n'

export interface RoomCardContent {
  id: BookingFormatId
  image: string
  alt: string
  badge: string
  title: string
  text: string
  features: string[]
  price: string
  cta: string
}

export interface UsefulInfoItem {
  label: string
  text: string
}

export interface FaqItem {
  question: string
  answer: string
}

export interface FaqTab {
  id: 'families' | 'retreats'
  label: string
  items: FaqItem[]
}

export interface ConversionContent {
  topBarStatus: string
  navFaq: string
  hero: {
    badge: string
    title: string
    subtitle: string
    bullets: [string, string, string]
    ctaPrimary: string
    ctaSecondary: string
    microtext: string
  }
  rooms: {
    eyebrow: string
    title: string
    text: string
    items: [RoomCardContent, RoomCardContent, RoomCardContent, RoomCardContent]
    usefulInfoTitle: string
    usefulInfoItems: [UsefulInfoItem, UsefulInfoItem, UsefulInfoItem, UsefulInfoItem]
    promoCta: string
  }
  retreats: {
    badge: string
    title: string
    subtitle: string
    advantages: [
      { title: string; text: string },
      { title: string; text: string },
      { title: string; text: string },
      { title: string; text: string },
    ]
    stepsTitle: string
    steps: [
      { title: string; text: string },
      { title: string; text: string },
      { title: string; text: string },
    ]
    ctaPrimary: string
    ctaSecondary: string
  }
  faq: {
    eyebrow: string
    title: string
    subtitle: string
    tabs: [FaqTab, FaqTab]
  }
  bookingModal: {
    eyebrow: string
    title: string
    subtitle: string
    closeAria: string
    fields: {
      nameLabel: string
      namePlaceholder: string
      contactLabel: string
      contactPlaceholder: string
      formatLabel: string
      datesLabel: string
      datesPlaceholder: string
      checkInLabel: string
      checkOutLabel: string
      nightsLabel: string
      guestsLabel: string
      guestsPlaceholder: string
    }
    formats: Record<BookingFormatId, string>
    submitLabel: string
    submittingLabel: string
    validationError: string
    dateRangeError: string
    submitError: string
    successTitle: string
    successText: string
    successDirectHint: string
    successDirectCta: string
    copiedBadge: string
    orDivider: string
    altDirectButton: string
    altPhoneButton: string
    directMessageTemplate: {
      header: string
      format: string
      dates: string
      guests: string
      name: string
      contact: string
      notSpecified: string
    }
  }
}

export const conversionContent: Record<Locale, ConversionContent> = {
  uk: {
    topBarStatus: 'Поляниця · Буковель · Відкриті для бронювання',
    navFaq: 'Запитання',
    hero: {
      badge: 'Буковель (Поляниця) · Сімейне шале серед смерекового лісу',
      title: 'Сімейний відпочинок у Карпатах з панорамою гір просто з ліжка',
      subtitle:
        'Дерев’яне шале GREEN LAND за 30 хвилин від витягів Буковеля: затишні номери для пар і родин до 6 гостей, домашні сніданки у власному ресторані, тиша лісу та трансфер від вокзалу.',
      bullets: [
        'Панорамні вікна на Карпати в кожному номері',
        'Власний ресторан зі сніданками та карпатською кухнею',
        'Трансфер від вокзалу за потребою',
      ],
      ctaPrimary: 'Перевірити вільні дати',
      ctaSecondary: 'Обрати номер',
      microtext: 'Відповідаємо протягом 20 хвилин · Без прихованих комісій',
    },
    rooms: {
      eyebrow: 'Проживання',
      title: 'Дерев’яні номери та шале з панорамним видом на Карпати',
      text: 'Оберіть формат під вашу поїздку — для романтичних вихідних удвох, сімейного відпочинку з дітьми або перезавантаження на природі.',
      items: [
        {
          id: 'apartments-1-2',
          image: '/media/photo-12.jpg',
          alt: 'Двокімнатні апартаменти GREEN LAND з натурального дерева та власною терасою з видом на Карпати',
          badge: 'Для сім’ї або компанії · до 6 гостей',
          title: 'Апартаменти 1 та 2',
          text: 'Двокімнатні апартаменти з натурального дерева, високими стелями та власною терасою з виглядом на Карпати. Дві окремі спальні й кухня-вітальня дають кожному свій простір, а вранці вся родина збирається за столом із панорамою.',
          features: [
            'До 6 гостей: 2 двоспальні ліжка в окремих кімнатах + 2 спальні місця на розкладному дивані',
            'Власна кухня: плита, чайник, холодильник, посуд (зручно з малюками)',
            'Власна тераса з видом на гори й світанки',
            'Власна ванна кімната, рушники, фен, засоби гігієни',
          ],
          price: 'від 6 000 ₴ / ніч',
          cta: 'Дізнатися вільні дати та ціну',
        },
        {
          id: 'rooms-1-4',
          image: '/media/photo-10.jpg',
          alt: 'Світлий дерев’яний номер із широким двоспальним ліжком та панорамним видом на гори',
          badge: 'Для пари або пари з дитиною · 2–3 гості',
          title: 'Номери 1, 2, 3, 4',
          text: 'Світлі номери з теплого натурального дерева для повільних ранків і тихих вечорів. Прокидайтеся з першими променями крізь панорамні вікна, а каву пийте на терасі в тиші смерекового лісу. У номерах 1 та 2 є віконне ліжко з видом на гори — затишне місце для третього гостя. Діти люблять його найбільше: можна дивитися на засніжені схили, не встаючи з ліжка.',
          features: [
            '2 гості: широке двоспальне ліжко (номери 1, 2, 3, 4)',
            'У номерах 1 та 2 є віконне ліжко з видом на гори — затишне місце для третього гостя; до 3 гостей',
            'Вихід на спільну терасу з краєвидом на схили',
            'Спільна кухня-вітальня на всі номери: плита, чайник, холодильник, посуд',
            'Власна ванна кімната, рушники, косметичні засоби',
          ],
          price: 'від 2 800 ₴ / ніч · залежно від сезону',
          cta: 'Забронювати номер',
        },
        {
          id: 'mansard-5-6',
          image: '/media/photo-14.jpg',
          alt: 'Дворівневий номер з мансардою під дерев\u2019яним дахом та вікном у небо',
          badge: 'Для чотирьох друзів · 4 гості',
          title: 'Дворівневі номери з мансардою 5 та 6 під дерев’яним дахом',
          text: 'Атмосферна кімната під скошеним дерев’яним дахом із мансардним вікном у небо, через яке ввечері видно зорі. Практичний і затишний варіант із двоспальним ліжком та двома окремими на мансарді — чудово підходить для друзів, колег, учасників ретриту або як додаткова спальня для дітей поруч із батьками.',
          features: [
            '4 гості (двоспальне та два окремі зручні ліжка)',
            'Мансардне вікно в даху з видом на небо',
            'Максимальна тиша та запах натурального дерева',
            'Повний комплект рушників і зручностей, міні-холодильник і чайник (без повноцінної кухні — смачну домашню їжу можна замовити в ресторані)',
          ],
          price: 'від 3 000 ₴ / ніч',
          cta: 'Перевірити доступність',
        },
        {
          id: 'apartments-3',
          image: '/media/photo-11.jpg',
          alt: 'Апартаменти 3 з натурального дерева та власною терасою з видом на гори',
          badge: 'Для сім’ї з дитиною · до 4 гостей',
          title: 'Апартаменти 3',
          text: 'Двокімнатні апартаменти з натурального дерева та власною терасою. Тихе місце для сім’ї: окрема спальня для батьків, а діти зручно влаштовуються у вітальні.',
          features: [
            'До 4 гостей: двоспальне ліжко + 2 спальні місця на розкладному дивані',
            'Власна кухня: зручно готувати для дітей',
            'Власна тераса з видом на гори й світанки',
            'Власна ванна кімната, рушники, фен, засоби гігієни',
          ],
          price: 'від 5 000 ₴ / ніч · залежно від сезону',
          cta: 'Дізнатися вільні дати та ціну',
        },
      ],
      usefulInfoTitle: 'Що входить у вартість та умови проживання',
      usefulInfoItems: [
        {
          label: 'Включено у вартість',
          text: 'Постільна білизна, рушники, фен, засоби гігієни, Wi-Fi та автономне енергозабезпечення для комфорту під час перебоїв з електрикою.',
        },
        {
          label: 'За додаткову плату',
          text: 'Харчування в ресторані GREEN LAND та трансфер від вокзалу до шале.',
        },
        {
          label: 'За попереднім узгодженням',
          text: 'Ранній заїзд — за наявності вільного номера та попереднім узгодженням.',
        },
        {
          label: 'Для відпочинку з дітьми',
          text: 'Спокійна територія поруч із лісом; для сімей доступні апартаменти з власною кухнею.',
        },
      ],
      promoCta: 'Перевірити вільні дати',
    },
    retreats: {
      badge: 'Для організаторів ретритів, йога-тічерів та психологів · Групові виїзди в Карпатах',
      title: 'Простір у Поляниці для ретритів і терапевтичних груп, де фокус — на учасниках, а не на побуті',
      subtitle:
        'Сімейне шале GREEN LAND поруч із Буковелем створене для камерних груп у тиші смерекового лісу: зал із панорамним вікном, домашнє харчування під ваш розклад, розміщення групи та допомога з трансфером.',
      advantages: [
        {
          title: 'Камерна атмосфера та приватність',
          text: 'Невеликий формат шале серед природи без галасливих натовпів — учасникам легше розслабитись і зануритись у практику чи групову роботу.',
        },
        {
          title: 'Світлий зал із видом на гори',
          text: 'Простір із натурального дерева та панорамними вікнами підходить для ранкової йоги, дихальних практик, медитацій, тілесних і психологічних сесій.',
        },
        {
          title: 'Харчування під ритм програми',
          text: 'Узгоджуємо меню заздалегідь: легкі сніданки до ранкових практик, ситні обіди й вечері в ресторані шале — без витрат часу групи на пошук закладів.',
        },
        {
          title: 'Підтримка з логістикою заїзду',
          text: 'Допоможемо скоординувати зустріч і трансфер учасників із вокзалу або точки прибуття, щоб група зібралась вчасно та без зайвого стресу.',
        },
      ],
      stepsTitle: 'Як проходить організація заїзду',
      steps: [
        {
          title: 'Надсилаєте запит',
          text: 'дати, орієнтовна кількість учасників і формат програми.',
        },
        {
          title: 'Узгоджуємо умови',
          text: 'підбираємо розміщення, графік харчування, зал і трансфер під ваш таймінг.',
        },
        {
          title: 'Фіксуємо бронювання',
          text: 'ви зосереджуєтесь на програмі та групі, а побутову координацію ми беремо на себе.',
        },
      ],
      ctaPrimary: 'Запросити умови та вільні дати для групи',
      ctaSecondary: 'Обговорити формат ретриту в Direct',
    },
    faq: {
      eyebrow: 'Відповіді на запитання',
      title: 'Часті запитання',
      subtitle: 'Усе, що важливо знати перед бронюванням сімейного відпочинку або групового ретриту.',
      tabs: [
        {
          id: 'families',
          label: 'Для родин та індивідуального відпочинку',
          items: [
            {
              question: 'Наскільки близько шале розташоване до курорту Буковель?',
              answer:
                'Ми знаходимось у Поляниці (вул. Росиш, 648-В) на спокійному схилі серед ялинового лісу — 20 хвилин на авто від витягів та інфраструктури Буковеля, але подалі від шуму центральних доріг. Зранку можна легко дістатися до схилів, а ввечері повернутися в тишу природи.',
            },
            {
              question: 'Який номер найкраще обрати для сім’ї з дітьми?',
              answer:
                'Для родини до 4 гостей найзручніші «Апартаменти 3»: тут є своя кухня, де зручно приготувати перекус або дитячу їжу, та тераса з видом на гори. Якщо подорожуєте з підлітками або компанією до 6 людей, пропонуємо обрати двокімнатні «Апартаменти 1» чи «Апартаменти 2».',
            },
            {
              question: 'Як організоване харчування на території?',
              answer:
                'У GREEN LAND працює власний затишний ресторан (щодня з 09:00 до 20:00) зі стравами домашньої та карпатської кухні. Сніданки готуємо на вибір (яйця бенедикт, омлети, вівсянка, сирники, млинці) — їх бажано замовляти звечора, щоб зранку все було готове до зручного для вас часу.',
            },
            {
              question: 'Чи допоможете дістатися до шале, якщо ми їдемо потягом?',
              answer:
                'Так, за додаткову плату ми організовуємо трансфер від вокзалу прямо до GREEN LAND та у зворотному напрямку. Просто напишіть нам дату, час прибуття та кількість пасажирів під час бронювання — ми заздалегідь узгодимо маршрут.',
            },
            {
              question: 'О котрій годині заїзд та виїзд?',
              answer:
                'Стандартний час заїзду — з 14:00, виїзду — до 11:00. Якщо ви приїжджаєте раніше або виїжджаєте пізніше, попередьте нас заздалегідь — за наявності вільного номера підкажемо зручний варіант.',
            },
            {
              question: 'Як забронювати дати та чи потрібна передоплата?',
              answer:
                'Залиште заявку на сайті або напишіть нам у зручний месенджер / Instagram Direct, вказавши бажані дати та кількість гостей. Ми підтвердимо наявність номера протягом 20 хвилин і надішлемо умови фіксації бронювання.',
            },
          ],
        },
        {
          id: 'retreats',
          label: 'Для організаторів ретритів та груп',
          items: [
            {
              question: 'Які умови є для проведення йога- та психологічних ретритів?',
              answer:
                'У нас є світла дерев’яна зала з великим панорамним вікном і видом на гори, тиха територія серед лісу без стороннього шуму, проживання в затишних дерев’яних номерах та власний ресторан. Простір підходить для ранкових практик, медитацій, тілесних і терапевтичних груп.',
            },
            {
              question: 'На яку кількість учасників розраховане шале?',
              answer:
                'Ми спеціалізуємося на камерних групах, де важлива приватність і близький контакт між учасниками. Напишіть нам орієнтовну кількість людей і бажаний формат розселення (по 2 особи чи окремо), і ми підберемо оптимальну конфігурацію номерів.',
            },
            {
              question: 'Чи можна адаптувати графік і меню ресторану під розклад ретриту?',
              answer:
                'Так, для груп ми узгоджуємо індивідуальний таймінг сніданків, обідів та вечерь (наприклад, легкий ранковий чай перед практикою і повноцінний сніданок після неї), а також заздалегідь обговорюємо побажання щодо страв.',
            },
            {
              question: 'Чи допомагаєте ви з трансфером для всієї групи?',
              answer:
                'Так, допомагаємо організувати груповий трансфер із вокзалу або точки збору до шале й назад, щоб усі учасники прибули одночасно без зайвих пересадок.',
            },
            {
              question: 'За скільки часу краще бронювати дати під ретрит?',
              answer:
                'Для групових виїздів найкраще звертатися за 3–6 тижнів до запланованої дати, особливо на вихідні або пікові сезони. Надішліть нам запит із датами — ми зафіксуємо пропозицію та узгодимо деталі програми.',
            },
          ],
        },
      ],
    },
    bookingModal: {
      eyebrow: 'Швидка заявка',
      title: 'Перевірити вільні дати у GREEN LAND',
      subtitle: 'Залиште контакти або оберіть зручний канал зв’язку — менеджер відповість протягом 20 хвилин.',
      closeAria: 'Закрити вікно бронювання',
      fields: {
        nameLabel: 'Ваше ім’я',
        namePlaceholder: 'Наприклад, Олена',
        contactLabel: 'Телефон або Telegram / Viber',
        contactPlaceholder: '+380 67 ... або @username',
        formatLabel: 'Оберіть формат розміщення',
        datesLabel: 'Бажані дати',
        datesPlaceholder: 'Наприклад, 14–17 січня',
        checkInLabel: 'Заїзд',
        checkOutLabel: 'Виїзд',
        nightsLabel: 'ночей',
        guestsLabel: 'Кількість гостей',
        guestsPlaceholder: 'Наприклад, 2 дорослих і дитина',
      },
      formats: {
        'apartments-1-2': 'Апартаменти 1 чи 2 (до 6 гостей, власна кухня)',
        'rooms-1-4': 'Номери 1–4 (для 2 гостей, загальна кухня)',
        'mansard-5-6': 'Номери з мансардою 5 та 6 (до 4 гостей, без кухні)',
        'apartments-3': 'Апартаменти 3 (до 4 гостей, власна кухня)',
        retreat: 'Ретрит / Група',
      },
      submitLabel: 'Надіслати запит',
      submittingLabel: 'Надсилаємо...',
      validationError: 'Будь ласка, вкажіть ім’я та телефон або месенджер для відповіді.',
      dateRangeError: 'Оберіть коректні дати заїзду та виїзду. Виїзд має бути пізніше за заїзд.',
      submitError: 'Не вдалося надіслати форму. Напишіть нам в Instagram Direct або зателефонуйте.',
      successTitle: 'Дякуємо! Ми отримали ваш запит і зв’яжемося протягом 20 хвилин',
      successText:
        'Ми перевіримо наявність вільних місць і зв’яжемося з вами протягом 20 хвилин.',
      successDirectHint: 'Запит на сайті GREEN LAND готовий до відправки в Direct',
      successDirectCta: 'Надіслати в Instagram Direct',
      copiedBadge: 'Текст скопійовано!',
      orDivider: 'або зв’яжіться миттєво',
      altDirectButton: 'Написати в Instagram Direct',
      altPhoneButton: 'Зателефонувати: +380 67 219 17 17',
      directMessageTemplate: {
        header: 'Вітаю! Запит на бронювання із сайту GREEN LAND:',
        format: 'Формат',
        dates: 'Бажані дати',
        guests: 'Гостей',
        name: 'Ім’я',
        contact: 'Контакт',
        notSpecified: 'уточню при спілкуванні',
      },
    },
  },

  en: {
    topBarStatus: 'Polianytsia · Bukovel · Open for bookings',
    navFaq: 'FAQ',
    hero: {
      badge: 'Bukovel (Polianytsia) · Family Chalet in the Spruce Forest',
      title: 'A Carpathian family getaway with mountain views right from your bed',
      subtitle:
        'Wooden chalet GREEN LAND 30 minutes from Bukovel ski lifts: cozy rooms for couples and families up to 6 guests, homemade breakfasts in our restaurant, forest silence and train station transfers.',
      bullets: [
        'Panoramic Carpathian windows in every room',
        'On-site restaurant with breakfasts & Carpathian cuisine',
        'Train station transfer available on request',
      ],
      ctaPrimary: 'Check Available Dates',
      ctaSecondary: 'Choose a Room',
      microtext: 'We reply within 20 minutes · Zero hidden fees',
    },
    rooms: {
      eyebrow: 'Accommodation',
      title: 'Wooden rooms and chalets with panoramic Carpathian views',
      text: 'Choose the setup that fits your trip — a romantic weekend for two, a family holiday with kids or a peaceful nature reset.',
      items: [
        {
          id: 'apartments-1-2',
          image: '/media/photo-12.jpg',
          alt: 'Two-room GREEN LAND apartments made of natural wood with a private terrace overlooking the Carpathians',
          badge: 'For families or groups · up to 6 guests',
          title: 'Apartments 1 & 2',
          text: 'Two-room apartments crafted from natural wood, with high ceilings and a private terrace overlooking the Carpathians. Two separate bedrooms and a kitchen-living room give everyone their own space, while the family can gather around the table with a panoramic view.',
          features: [
            'Up to 6 guests: 2 double beds in separate rooms + 2 sleeping places on the sofa bed',
            'Private kitchen: stove, kettle, fridge and tableware (convenient for families with little ones)',
            'Private terrace with mountain views and sunrise panoramas',
            'Private bathroom, towels, hairdryer and toiletries',
          ],
          price: 'from 6,000 ₴ / night',
          cta: 'Check Dates & Pricing',
        },
        {
          id: 'rooms-1-4',
          image: '/media/photo-10.jpg',
          alt: 'Bright timber room with a wide double bed and panoramic mountain views',
          badge: 'For couples or couples with a child · 2–3 guests',
          title: 'Rooms 1, 2, 3 & 4',
          text: 'Bright rooms finished in warm natural wood, made for slow mornings and quiet evenings. Wake up to the first rays of sunlight through panoramic windows, then enjoy coffee on the terrace in the silence of the spruce forest. Rooms 1 and 2 also feature a window-side bed with mountain views — a cozy spot for a third guest. Children love it most: they can watch the snow-covered slopes without getting out of bed.',
          features: [
            '2 guests: a wide double bed in each of Rooms 1, 2, 3 and 4',
            'Rooms 1 and 2 also have a window-side bed with mountain views — a cozy sleeping place for a third guest; up to 3 guests',
            'Access to a shared terrace overlooking the slopes',
            'Shared kitchen-lounge for all rooms: stove, kettle, fridge and tableware',
            'Private bathroom, towels and toiletries',
          ],
          price: 'from 2,800 ₴ / night · depending on season',
          cta: 'Book a Room',
        },
        {
          id: 'mansard-5-6',
          image: '/media/photo-14.jpg',
          alt: 'Two-level attic room 5 & 6 beneath timber roof with skylight window',
          badge: 'For four friends · 4 guests',
          title: 'Two-Level Attic Rooms 5 & 6 Under Timber Roof',
          text: 'An atmospheric space beneath the pitched wooden roof with a skylight framing the starry night sky. A practical, cozy layout with a double bed plus two single attic beds — ideal for friends, retreat guests or older children.',
          features: [
            '4 guests (double bed plus two comfortable single beds)',
            'Skylight window facing the night sky',
            'Deep forest quiet and scent of natural timber',
            'Full towel set, mini-fridge and kettle (no full kitchen — homemade meals available in our restaurant)',
          ],
          price: 'from 3,000 ₴ / night',
          cta: 'Check Availability',
        },
        {
          id: 'apartments-3',
          image: '/media/photo-11.jpg',
          alt: 'Apartment 3 made of natural wood with a private terrace and mountain views',
          badge: 'For a family with a child · up to 4 guests',
          title: 'Apartment 3',
          text: 'A two-room apartment made of natural wood with a private terrace. A quiet family space with a separate bedroom for parents and a comfortable living room where children can settle in.',
          features: [
            'Up to 4 guests: one double bed + 2 sleeping places on the sofa bed',
            'Private kitchen, convenient for preparing meals for children',
            'Private terrace with mountain views and sunrise panoramas',
            'Private bathroom, towels, hairdryer and toiletries',
          ],
          price: 'from 5,000 ₴ / night · depending on season',
          cta: 'Check Dates & Pricing',
        },
      ],
      usefulInfoTitle: 'What’s included and useful stay information',
      usefulInfoItems: [
        {
          label: 'Included in the room rate',
          text: 'Bed linen, towels, hairdryer, toiletries, Wi-Fi and autonomous power supply to support your comfort during power outages.',
        },
        {
          label: 'Available at an extra charge',
          text: 'Meals at the GREEN LAND restaurant and transfers from the railway station to the chalet.',
        },
        {
          label: 'By prior arrangement',
          text: 'Early check-in is possible subject to room availability and prior arrangement.',
        },
        {
          label: 'Family-friendly stay',
          text: 'A peaceful setting near the forest; apartments with a private kitchen are available for families.',
        },
      ],
      promoCta: 'Check Available Dates',
    },
    retreats: {
      badge: 'For retreat leaders, yoga teachers & psychologists · Group stays in the Carpathians',
      title: 'A retreat space in Polianytsia where you focus on your group, not logistics',
      subtitle:
        'GREEN LAND family chalet near Bukovel is designed for intimate groups in forest stillness: a panoramic timber practice hall, tailored meal times, cozy accommodation and coordinated arrival transfers.',
      advantages: [
        {
          title: 'Intimate atmosphere & privacy',
          text: 'A small chalet tucked in nature without busy resort crowds — easier for guests to unwind and dive deep into practice.',
        },
        {
          title: 'Sunlit hall with mountain views',
          text: 'Natural wood interior with panoramic windows suited for sunrise yoga, breathwork, meditation, somatic and therapy sessions.',
        },
        {
          title: 'Dining timed to your schedule',
          text: 'Pre-arranged menus: light pre-practice tea, hearty brunches and cozy dinners in our restaurant — zero wasted time searching for cafés.',
        },
        {
          title: 'Group arrival coordination',
          text: 'We help coordinate train station meetups and shared transfers so your whole group arrives on time stress-free.',
        },
      ],
      stepsTitle: 'How group organization works',
      steps: [
        {
          title: 'Send your inquiry',
          text: 'share your dates, approximate group size and program format.',
        },
        {
          title: 'Align on details',
          text: 'we match rooms, meal schedule, hall setup and transfers to your timetable.',
        },
        {
          title: 'Lock in your dates',
          text: 'you focus on guiding your participants while we handle hospitality.',
        },
      ],
      ctaPrimary: 'Request Group Terms & Dates',
      ctaSecondary: 'Discuss Retreat Format in Direct',
    },
    faq: {
      eyebrow: 'Questions & Answers',
      title: 'Frequently Asked Questions',
      subtitle: 'Everything helpful to know before reserving a family stay or a group retreat.',
      tabs: [
        {
          id: 'families',
          label: 'For families & individual stays',
          items: [
            {
              question: 'How close is the chalet to Bukovel ski resort?',
              answer:
                'We are located in Polianytsia (648-V Rosysh St) on a quiet forested hillside — about a 20-minute drive from Bukovel lifts and resort amenities, yet away from main road noise.',
            },
            {
              question: 'Which room is best for a family with children?',
              answer:
                'For up to 4 guests, Apartment 3 is ideal thanks to its private kitchen for quick family meals and mountain-view terrace. For families with teens or groups up to 6, choose our two-bedroom Apartments 1 or 2.',
            },
            {
              question: 'How does dining work on the property?',
              answer:
                'GREEN LAND has its own cozy restaurant open daily from 09:00 to 20:00 serving homestyle and Carpathian cuisine. Breakfasts (Eggs Benedict, omelettes, oatmeal, syrnyky, crepes) are best ordered the evening prior.',
            },
            {
              question: 'Can you help us reach the chalet if we arrive by train?',
              answer:
                'Yes, for an additional fee we arrange private transfers from the railway station directly to GREEN LAND and back. Share your arrival date, time and party size when booking.',
            },
            {
              question: 'What are check-in and check-out hours?',
              answer:
                'Standard check-in starts at 14:00 and check-out is until 11:00. Let us know in advance if you arrive early or depart late and we will help whenever rooms are free.',
            },
            {
              question: 'How do I book dates and is prepayment required?',
              answer:
                'Submit the quick request form on this site or message us on Instagram Direct with your dates and guest count. We confirm availability within 20 minutes and share booking confirmation terms.',
            },
          ],
        },
        {
          id: 'retreats',
          label: 'For retreat organizers & groups',
          items: [
            {
              question: 'What facilities are available for yoga and psychology retreats?',
              answer:
                'We offer a bright wooden hall with panoramic mountain windows, peaceful forest grounds away from crowds, cozy timber rooms and an on-site restaurant.',
            },
            {
              question: 'What group size fits the chalet best?',
              answer:
                'We specialize in intimate groups where privacy and genuine connection matter. Share your headcount and preferred room pairing and we will prepare the best room configuration.',
            },
            {
              question: 'Can restaurant hours and menus follow our retreat schedule?',
              answer:
                'Yes, for groups we align custom breakfast, lunch and dinner times (such as light morning tea before practice followed by full breakfast) and agree on dishes beforehand.',
            },
            {
              question: 'Do you help arrange transfers for the whole group?',
              answer:
                'Yes, we coordinate group transfers from the railway station or meeting point straight to the chalet and back.',
            },
            {
              question: 'How far ahead should we reserve dates for a retreat?',
              answer:
                'We recommend reaching out 3–6 weeks before your target dates, especially for weekends or peak seasons. Send your dates and we will hold options for your group.',
            },
          ],
        },
      ],
    },
    bookingModal: {
      eyebrow: 'Quick Request',
      title: 'Check Available Dates at GREEN LAND',
      subtitle: 'Leave your details or choose a quick contact option — our host replies within 20 minutes.',
      closeAria: 'Close booking window',
      fields: {
        nameLabel: 'Your name',
        namePlaceholder: 'e.g., Olena',
        contactLabel: 'Phone or Telegram / Viber',
        contactPlaceholder: '+380 67 ... or @username',
        formatLabel: 'Accommodation format',
        datesLabel: 'Preferred dates',
        datesPlaceholder: 'e.g., Jan 14–17',
        checkInLabel: 'Check-in',
        checkOutLabel: 'Check-out',
        nightsLabel: 'nights',
        guestsLabel: 'Guests',
        guestsPlaceholder: 'e.g., 2 adults & 1 child',
      },
      formats: {
        'apartments-1-2': 'Apartments 1 or 2 (up to 6 guests, private kitchen)',
        'rooms-1-4': 'Rooms 1–4 (2 guests, shared kitchen)',
        'mansard-5-6': 'Attic Rooms 5 & 6 (up to 4 guests, no kitchen)',
        'apartments-3': 'Apartment 3 (up to 4 guests, private kitchen)',
        retreat: 'Retreat / Group',
      },
      submitLabel: 'Send Inquiry',
      submittingLabel: 'Sending...',
      validationError: 'Please enter your name and phone or messenger contact.',
      dateRangeError: 'Please choose valid check-in and check-out dates. Check-out must be after check-in.',
      submitError: 'Could not send form. Please message us in Instagram Direct or call.',
      successTitle: 'Thank you! We received your inquiry and will reply within 20 minutes',
      successText:
        'Your request text has been copied — click below to paste and send it in Instagram Direct for instant manager confirmation.',
      successDirectHint: 'Ready to send your GREEN LAND website request in Direct',
      successDirectCta: 'Send via Instagram Direct',
      copiedBadge: 'Copied!',
      orDivider: 'or reach us instantly',
      altDirectButton: 'Message on Instagram Direct',
      altPhoneButton: 'Call: +380 67 219 17 17',
      directMessageTemplate: {
        header: 'Hello! Booking inquiry from the GREEN LAND website:',
        format: 'Format',
        dates: 'Dates',
        guests: 'Guests',
        name: 'Name',
        contact: 'Contact',
        notSpecified: 'to be confirmed',
      },
    },
  },

  ro: {
    topBarStatus: 'Polianița · Bukovel · Deschis pentru rezervări',
    navFaq: 'Întrebări',
    hero: {
      badge: 'Bukovel (Polianița) · Cabană de familie în pădurea de molid',
      title: 'Vacanță de familie în Carpați cu panoramă spre munți chiar din pat',
      subtitle:
        'Cabana din lemn GREEN LAND la 30 de minute de pârtiile Bukovel: camere primitoare pentru cupluri și familii până la 6 oaspeți, mic dejun de casă în restaurantul propriu, liniște și transfer de la gară.',
      bullets: [
        'Ferestre panoramice spre Carpați în fiecare cameră',
        'Restaurant propriu cu mic dejun și bucătărie carpatică',
        'Transfer de la gară la cerere',
      ],
      ctaPrimary: 'Verifică datele disponibile',
      ctaSecondary: 'Alege camera',
      microtext: 'Răspundem în 20 de minute · Fără comisioane ascunse',
    },
    rooms: {
      eyebrow: 'Cazare',
      title: 'Camere și cabane din lemn cu vedere panoramică spre Carpați',
      text: 'Alegeți formatul potrivit călătoriei voastre — pentru un weekend romantic în doi, vacanță cu copiii sau relaxare în natură.',
      items: [
        {
          id: 'apartments-1-2',
          image: '/media/photo-12.jpg',
          alt: 'Apartamente GREEN LAND cu două camere din lemn natural și terasă proprie cu vedere spre Carpați',
          badge: 'Pentru familie sau grup · până la 6 oaspeți',
          title: 'Apartamentele 1 și 2',
          text: 'Apartamente cu două camere, realizate din lemn natural, tavane înalte și terasă proprie cu vedere spre Carpați. Două dormitoare separate și bucătăria-living oferă fiecăruia spațiul său, iar dimineața familia se poate reuni la masă cu priveliște panoramică.',
          features: [
            'Până la 6 oaspeți: 2 paturi duble în camere separate + 2 locuri de dormit pe canapeaua extensibilă',
            'Bucătărie proprie: plită, fierbător, frigider și veselă (comod pentru familiile cu copii mici)',
            'Terasă proprie cu vedere la munți și răsărituri',
            'Baie proprie, prosoape, uscător de păr și produse de igienă',
          ],
          price: 'de la 6 000 ₴ / noapte',
          cta: 'Află datele și prețul',
        },
        {
          id: 'rooms-1-4',
          image: '/media/photo-10.jpg',
          alt: 'Cameră luminoasă din lemn cu pat dublu spațios și vedere panoramică spre munți',
          badge: 'Pentru cupluri sau cupluri cu un copil · 2–3 oaspeți',
          title: 'Camerele 1, 2, 3 și 4',
          text: 'Camere luminoase din lemn natural și cald, create pentru dimineți lente și seri liniștite. Treziți-vă cu primele raze prin ferestrele panoramice și savurați cafeaua pe terasă, în liniștea pădurii de molid. Camerele 1 și 2 au și un pat lângă fereastră, cu vedere la munți — un loc confortabil pentru al treilea oaspete. Copiii îl adoră: pot privi pârtiile înzăpezite fără să se ridice din pat.',
          features: [
            '2 oaspeți: pat dublu spațios în fiecare dintre camerele 1, 2, 3 și 4',
            'Camerele 1 și 2 au și un pat lângă fereastră, cu vedere la munți — un loc confortabil pentru al treilea oaspete; până la 3 oaspeți',
            'Acces la terasa comună cu vedere spre versanți',
            'Bucătărie-living comună pentru toate camerele: plită, fierbător, frigider și veselă',
            'Baie proprie, prosoape și produse cosmetice',
          ],
          price: 'de la 2 800 ₴ / noapte · în funcție de sezon',
          cta: 'Rezervă o cameră',
        },
        {
          id: 'mansard-5-6',
          image: '/media/photo-14.jpg',
          alt: 'Cameră pe două niveluri cu mansardă sub acoperiș de lemn și fereastră spre cer',
          badge: 'Pentru patru prieteni · 4 oaspeți',
          title: 'Camere pe două niveluri cu mansardă 5 și 6 sub acoperiș de lemn',
          text: 'Cameră cu atmosferă caldă sub acoperișul înclinat, cu fereastră de mansardă spre cerul înstelat. Pat dublu plus două paturi separate la mansardă.',
          features: [
            '4 oaspeți (un pat dublu și două paturi separate comode)',
            'Fereastră de mansardă în acoperiș cu vedere spre cer',
            'Liniște deplină și parfum de lemn natural',
            'Set complet de prosoape, mini-frigider și fierbător (fără bucătărie — preparate calde disponibile în restaurant)',
          ],
          price: 'de la 3 000 ₴ / noapte',
          cta: 'Verifică disponibilitatea',
        },
        {
          id: 'apartments-3',
          image: '/media/photo-11.jpg',
          alt: 'Apartamentul 3 din lemn natural cu terasă proprie și vedere spre munți',
          badge: 'Pentru o familie cu copil · până la 4 oaspeți',
          title: 'Apartamentul 3',
          text: 'Apartament cu două camere din lemn natural și terasă proprie. Un loc liniștit pentru familie: dormitor separat pentru părinți, iar copiii se pot instala confortabil în living.',
          features: [
            'Până la 4 oaspeți: pat dublu + 2 locuri de dormit pe canapeaua extensibilă',
            'Bucătărie proprie, practică pentru pregătirea meselor copiilor',
            'Terasă proprie cu vedere la munți și răsărituri',
            'Baie proprie, prosoape, uscător de păr și produse de igienă',
          ],
          price: 'de la 5 000 ₴ / noapte · în funcție de sezon',
          cta: 'Află datele și prețul',
        },
      ],
      usefulInfoTitle: 'Ce este inclus și informații utile despre cazare',
      usefulInfoItems: [
        {
          label: 'Inclus în preț',
          text: 'Lenjerie de pat, prosoape, uscător de păr, produse de igienă, Wi-Fi și alimentare autonomă cu energie pentru confort în timpul întreruperilor de curent.',
        },
        {
          label: 'Contra cost suplimentar',
          text: 'Mese la restaurantul GREEN LAND și transfer de la gară până la cabană.',
        },
        {
          label: 'Cu acord prealabil',
          text: 'Sosirea devreme este posibilă în funcție de disponibilitatea camerei și cu acord prealabil.',
        },
        {
          label: 'Vacanță cu familia',
          text: 'Teritoriu liniștit lângă pădure; pentru familii sunt disponibile apartamente cu bucătărie proprie.',
        },
      ],
      promoCta: 'Verifică datele disponibile',
    },
    retreats: {
      badge: 'Pentru organizatori de retreaturi, profesori de yoga și psihologi · Grupuri în Carpați',
      title: 'Spațiu în Polianița pentru retreaturi și grupuri terapeutice, axat pe participanți, nu pe organizare',
      subtitle:
        'Cabana GREEN LAND lângă Bukovel găzduiește grupuri intime în liniștea pădurii: sală cu fereastră panoramică, mese după programul vostru, cazare și sprijin cu transferul.',
      advantages: [
        {
          title: 'Atmosferă intimă și intimitate',
          text: 'Format restrâns în mijlocul naturii, fără aglomerație — participanții se relaxează și intră ușor în practică.',
        },
        {
          title: 'Sală luminoasă spre munți',
          text: 'Spațiu din lemn natural cu ferestre panoramice pentru yoga matinală, respirație, meditație și sesiuni de grup.',
        },
        {
          title: 'Mese adaptate programului',
          text: 'Stabilim meniul din timp: gustări ușoare înainte de practică, prânz și cină în restaurantul cabanei.',
        },
        {
          title: 'Sprijin cu logistica sosirii',
          text: 'Coordonăm întâmpinarea și transferul participanților de la gară pentru ca grupul să ajungă împreună fără stres.',
        },
      ],
      stepsTitle: 'Cum se organizează șederea grupului',
      steps: [
        { title: 'Trimiteți solicitarea', text: 'datele, numărul estimat de participanți și formatul programului.' },
        { title: 'Stabilim detaliile', text: 'alegem camerele, orele meselor, sala și transferul.' },
        { title: 'Confirmăm rezervarea', text: 'vă dedicați grupului, iar noi ne ocupăm de găzduire.' },
      ],
      ctaPrimary: 'Solicită condiții și date pentru grup',
      ctaSecondary: 'Discută formatul în Direct',
    },
    faq: {
      eyebrow: 'Întrebări și răspunsuri',
      title: 'Întrebări frecvente',
      subtitle: 'Tot ce este util de știut înainte de a rezerva o vacanță de familie sau un retreat de grup.',
      tabs: [
        {
          id: 'families',
          label: 'Pentru familii și sejururi individuale',
          items: [
            {
              question: 'Cât de aproape este cabana de stațiunea Bukovel?',
              answer:
                'Ne aflăm în Polianița (str. Rosîș, 648-V) pe o pantă liniștită lângă pădurea de molid — la 20 de minute cu mașina de pârtiile Bukovel, departe de zgomotul drumului principal.',
            },
            {
              question: 'Ce cameră este potrivită pentru o familie cu copii?',
              answer:
                'Pentru până la 4 persoane recomandăm «Apartamentul 3» cu bucătărie proprie și terasă spre munți. Pentru familii mai mari sau până la 6 oaspeți sunt ideale «Apartamentele 1 și 2» cu două camere.',
            },
            {
              question: 'Cum sunt organizate mesele la cabană?',
              answer:
                'GREEN LAND are propriul restaurant deschis zilnic între 09:00 și 20:00 cu preparate de casă și bucătărie carpatică. Micul dejun se comandă de preferință de cu seară.',
            },
            {
              question: 'Ne puteți ajuta cu transferul dacă venim cu trenul?',
              answer:
                'Da, contra cost organizăm transfer de la gară direct la GREEN LAND și înapoi. Menționați data și ora sosirii la rezervare.',
            },
            {
              question: 'Care sunt orele de check-in și check-out?',
              answer:
                'Check-in de la 14:00, check-out până la 11:00. Anunțați-ne din timp dacă sosiți mai devreme pentru a verifica disponibilitatea.',
            },
            {
              question: 'Cum rezervăm datele și este nevoie de avans?',
              answer:
                'Completați formularul rapid de pe site sau scrieți-ne în Instagram Direct cu datele dorite și numărul de persoane. Confirmăm disponibilitatea în 20 de minute.',
            },
          ],
        },
        {
          id: 'retreats',
          label: 'Pentru organizatori de retreaturi și grupuri',
          items: [
            {
              question: 'Ce condiții oferiți pentru retreaturi de yoga și psihologie?',
              answer:
                'Dispunem de o sală luminoasă din lemn cu fereastră panoramică spre munți, zonă liniștită în pădure, camere calde și restaurant propriu.',
            },
            {
              question: 'Pentru câți participanți este potrivită cabana?',
              answer:
                'Găzduim cu precădere grupuri intime unde contează intimitatea. Trimiteți-ne numărul estimat de persoane și configurația dorită de cazare.',
            },
            {
              question: 'Se pot adapta orele și meniul restaurantului la programul retreatului?',
              answer:
                'Da, coordonăm ore personalizate pentru mic dejun, prânz și cină, precum și preferințele alimentare ale grupului.',
            },
            {
              question: 'Ajutați cu transferul pentru întregul grup?',
              answer:
                'Da, coordonăm transferul de grup de la gară sau punctul de întâlnire până la cabană și retur.',
            },
            {
              question: 'Cu cât timp înainte este recomandat să rezervăm pentru un retreat?',
              answer:
                'Recomandăm solicitarea cu 3–6 săptămâni înainte, mai ales pentru weekenduri și sezonul de vârf.',
            },
          ],
        },
      ],
    },
    bookingModal: {
      eyebrow: 'Solicitare rapidă',
      title: 'Verifică datele disponibile la GREEN LAND',
      subtitle: 'Lăsați datele de contact sau alegeți contactul rapid — răspundem în 20 de minute.',
      closeAria: 'Închide fereastra de rezervare',
      fields: {
        nameLabel: 'Numele dumneavoastră',
        namePlaceholder: 'De ex., Elena',
        contactLabel: 'Telefon sau Telegram / Viber',
        contactPlaceholder: '+380 67 ... sau @username',
        formatLabel: 'Format de cazare',
        datesLabel: 'Date dorite',
        datesPlaceholder: 'De ex., 14–17 ianuarie',
        checkInLabel: 'Sosire',
        checkOutLabel: 'Plecare',
        nightsLabel: 'nopți',
        guestsLabel: 'Număr de oaspeți',
        guestsPlaceholder: 'De ex., 2 adulți și 1 copil',
      },
      formats: {
        'apartments-1-2': 'Apartamente 1 sau 2 (până la 6 oaspeți, bucătărie proprie)',
        'rooms-1-4': 'Camere 1–4 (2 oaspeți, bucătărie comună)',
        'mansard-5-6': 'Camere cu mansardă 5 și 6 (până la 4 oaspeți, fără bucătărie)',
        'apartments-3': 'Apartamentul 3 (până la 4 oaspeți, bucătărie proprie)',
        retreat: 'Retreat / Grup',
      },
      submitLabel: 'Trimite solicitarea',
      submittingLabel: 'Se trimite...',
      validationError: 'Vă rugăm să introduceți numele și un număr de telefon sau cont de mesagerie.',
      dateRangeError: 'Alegeți date valide de sosire și plecare. Plecarea trebuie să fie după sosire.',
      submitError: 'Nu s-a putut trimite formularul. Scrieți-ne pe Instagram Direct sau sunați.',
      successTitle: 'Mulțumim! Am primit solicitarea și vă contactăm în 20 de minute',
      successText:
        'Textul solicitării este deja copiat — apăsați butonul de mai jos pentru a-l trimite în Instagram Direct.',
      successDirectHint: 'Mesaj gata de trimis în Instagram Direct',
      successDirectCta: 'Trimite în Instagram Direct',
      copiedBadge: 'Copiat!',
      orDivider: 'sau contactați-ne instant',
      altDirectButton: 'Scrie pe Instagram Direct',
      altPhoneButton: 'Sună: +380 67 219 17 17',
      directMessageTemplate: {
        header: 'Bună ziua! Solicitare de rezervare de pe site-ul GREEN LAND:',
        format: 'Format',
        dates: 'Date dorite',
        guests: 'Oaspeți',
        name: 'Nume',
        contact: 'Contact',
        notSpecified: 'de stabilit',
      },
    },
  },

  md: {
    topBarStatus: 'Polianița · Bukovel · Deschis pentru rezervări',
    navFaq: 'Întrebări',
    hero: {
      badge: 'Bukovel (Polianița) · Cabană de familie în pădurea de brazi',
      title: 'Odihnă de familie în Carpați cu priveliște spre munți chiar din pat',
      subtitle:
        'Cabana din lemn GREEN LAND la 30 de minute de pârtiile Bukovel: odăi primitoare pentru cupluri și familii până la 6 oaspeți, dejun de casă în restaurantul propriu, liniște și transfer de la gară.',
      bullets: [
        'Ferestre panoramice spre Carpați în fiecare cameră',
        'Restaurant propriu cu dejunuri și bucătărie carpatică',
        'Transfer de la gară la necesitate',
      ],
      ctaPrimary: 'Verificați datele libere',
      ctaSecondary: 'Alegeți camera',
      microtext: 'Răspundem în decurs de 20 de minute · Fără comisioane ascunse',
    },
    rooms: {
      eyebrow: 'Cazare',
      title: 'Odăi și cabane din lemn cu vedere panoramică spre Carpați',
      text: 'Alegeți formatul potrivit călătoriei — pentru un weekend romantic în doi, odihnă cu copiii sau relaxare în natură.',
      items: [
        {
          id: 'apartments-1-2',
          image: '/media/photo-12.jpg',
          alt: 'Apartamente GREEN LAND cu două odăi din lemn natural și terasă proprie cu vedere spre Carpați',
          badge: 'Pentru familie sau grup · până la 6 oaspeți',
          title: 'Apartamentele 1 și 2',
          text: 'Apartamente cu două odăi din lemn natural, tavane înalte și terasă proprie cu priveliște spre Carpați. Două dormitoare separate și bucătăria-living oferă fiecăruia spațiul său, iar dimineața familia se adună la masă cu panoramă spre munți.',
          features: [
            'Până la 6 oaspeți: 2 paturi duble în odăi separate + 2 locuri de dormit pe canapeaua extensibilă',
            'Bucătărie proprie: plită, fierbător, frigider și veselă (comod pentru familiile cu copii mici)',
            'Terasă proprie cu vedere la munți și răsărituri',
            'Baie proprie, prosoape, uscător de păr și produse de igienă',
          ],
          price: 'de la 6 000 ₴ / noapte',
          cta: 'Aflați datele și prețul',
        },
        {
          id: 'rooms-1-4',
          image: '/media/photo-10.jpg',
          alt: 'Odaie luminoasă din lemn cu pat dublu larg și priveliște panoramică spre munți',
          badge: 'Pentru cupluri sau cupluri cu un copil · 2–3 oaspeți',
          title: 'Odăile 1, 2, 3 și 4',
          text: 'Odăi luminoase din lemn natural și cald, create pentru dimineți lente și seri liniștite. Treziți-vă cu primele raze prin ferestrele panoramice și savurați cafeaua pe terasă, în liniștea pădurii de brazi. Odăile 1 și 2 au și un pat lângă fereastră, cu vedere la munți — un loc comod pentru al treilea oaspete. Copiii îl adoră: pot privi pantele înzăpezite fără să se ridice din pat.',
          features: [
            '2 oaspeți: pat dublu larg în fiecare dintre odăile 1, 2, 3 și 4',
            'Odăile 1 și 2 au și un pat lângă fereastră, cu vedere la munți — un loc comod pentru al treilea oaspete; până la 3 oaspeți',
            'Ieșire pe terasa comună cu priveliște spre versanți',
            'Bucătărie-living comună pentru toate odăile: plită, fierbător, frigider și veselă',
            'Baie proprie, prosoape și produse cosmetice',
          ],
          price: 'de la 2 800 ₴ / noapte · în funcție de sezon',
          cta: 'Rezervați o odaie',
        },
        {
          id: 'mansard-5-6',
          image: '/media/photo-14.jpg',
          alt: 'Cameră cu două niveluri la mansardă 5 și 6 sub acoperiș de lemn',
          badge: 'Pentru patru prieteni · 4 oaspeți',
          title: 'Camere cu două niveluri la mansardă 5 și 6 sub acoperiș de lemn',
          text: 'Cameră atmosferică sub acoperișul de lemn cu fereastră spre cerul înstelat. Pat dublu plus două paturi separate la mansardă.',
          features: [
            '4 oaspeți (un pat dublu și două paturi separate comode)',
            'Fereastră în acoperiș cu vedere spre cer',
            'Liniște deplină și parfum de lemn natural',
            'Set complet de prosoape, mini-frigider și fierbător (fără bucătărie — bucate calde pot fi comandate la restaurant)',
          ],
          price: 'de la 3 000 ₴ / noapte',
          cta: 'Verificați disponibilitatea',
        },
        {
          id: 'apartments-3',
          image: '/media/photo-11.jpg',
          alt: 'Apartamentul 3 din lemn natural cu terasă proprie și priveliște spre munți',
          badge: 'Pentru o familie cu copil · până la 4 oaspeți',
          title: 'Apartamentul 3',
          text: 'Apartament cu două odăi din lemn natural și terasă proprie. Un loc liniștit pentru familie: dormitor separat pentru părinți, iar copiii se așază comod în living.',
          features: [
            'Până la 4 oaspeți: pat dublu + 2 locuri de dormit pe canapeaua extensibilă',
            'Bucătărie proprie, comodă pentru pregătirea mâncării pentru copii',
            'Terasă proprie cu vedere la munți și răsărituri',
            'Baie proprie, prosoape, uscător de păr și produse de igienă',
          ],
          price: 'de la 5 000 ₴ / noapte · în funcție de sezon',
          cta: 'Aflați datele și prețul',
        },
      ],
      usefulInfoTitle: 'Ce este inclus și informații utile despre cazare',
      usefulInfoItems: [
        {
          label: 'Inclus în preț',
          text: 'Lenjerie de pat, prosoape, uscător de păr, produse de igienă, Wi-Fi și alimentare autonomă cu energie pentru confort în timpul întreruperilor de curent.',
        },
        {
          label: 'Contra plată suplimentară',
          text: 'Mese la restaurantul GREEN LAND și transfer de la gară până la cabană.',
        },
        {
          label: 'Cu coordonare prealabilă',
          text: 'Sosirea timpurie este posibilă în funcție de disponibilitatea camerei și cu coordonare prealabilă.',
        },
        {
          label: 'Odihnă cu familia',
          text: 'Teritoriu liniștit lângă pădure; pentru familii sunt disponibile apartamente cu bucătărie proprie.',
        },
      ],
      promoCta: 'Verificați datele libere',
    },
    retreats: {
      badge: 'Pentru organizatori de retreaturi, profesori de yoga și psihologi · Grupuri în Carpați',
      title: 'Spațiu în Polianița pentru retreaturi și grupuri terapeutice, axat pe participanți, nu pe griji casnice',
      subtitle:
        'Cabana GREEN LAND lângă Bukovel este creată pentru grupuri intime în liniștea pădurii: sală cu fereastră panoramică, mese după program, cazare și ajutor cu transferul.',
      advantages: [
        {
          title: 'Atmosferă intimă și liniște',
          text: 'Format restrâns în mijlocul naturii fără aglomerație — participanții se relaxează ușor.',
        },
        {
          title: 'Sală luminoasă cu vedere spre munți',
          text: 'Spațiu din lemn natural și ferestre panoramice pentru yoga, respirație, meditații și sesiuni de grup.',
        },
        {
          title: 'Mese după ritmul programului',
          text: 'Stabilim meniul din timp: dejunuri ușoare, prânzuri și cine în restaurantul cabanei.',
        },
        {
          title: 'Sprijin cu logistica sosirii',
          text: 'Coordonăm întâlnirea și transferul participanților de la gară ca grupul să ajungă împreună.',
        },
      ],
      stepsTitle: 'Cum se organizează sosirea grupului',
      steps: [
        { title: 'Trimiteți solicitarea', text: 'datele, numărul estimat de participanți și formatul.' },
        { title: 'Coordonăm condițiile', text: 'alegem odăile, graficul meselor, sala și transferul.' },
        { title: 'Confirmăm rezervarea', text: 'vă concentrați pe program, iar noi avem grijă de primire.' },
      ],
      ctaPrimary: 'Solicitați condiții și date pentru grup',
      ctaSecondary: 'Discutați formatul în Direct',
    },
    faq: {
      eyebrow: 'Întrebări și răspunsuri',
      title: 'Întrebări frecvente',
      subtitle: 'Tot ce este important de știut înainte de a rezerva odihna sau un retreat.',
      tabs: [
        {
          id: 'families',
          label: 'Pentru familii și odihnă individuală',
          items: [
            {
              question: 'Cât de aproape este cabana de stațiunea Bukovel?',
              answer:
                'Ne aflăm în Polianița (str. Rosîș, 648-V) pe o coastă liniștită printre brazi — la 20 de minute cu mașina de telescaunele Bukovel, departe de zgomotul drumurilor centrale.',
            },
            {
              question: 'Ce odaie este mai potrivită pentru o familie cu copii?',
              answer:
                'Pentru până la 4 persoane sunt ideale «Apartamentele 3» cu bucătărie proprie și terasă spre munți. Pentru familii până la 6 persoane recomandăm «Apartamentele 1 sau 2» cu două odăi.',
            },
            {
              question: 'Cum este organizată alimentația pe teritoriu?',
              answer:
                'La GREEN LAND funcționează restaurantul propriu (zilnic 09:00–20:00) cu bucate de casă și carpatice. Dejunurile se comandă de dorit de cu seară.',
            },
            {
              question: 'Ne ajutați să ajungem la cabană dacă venim cu trenul?',
              answer:
                'Da, contra plată organizăm transfer de la gară direct la GREEN LAND și înapoi. Scrieți-ne data și ora sosirii la rezervare.',
            },
            {
              question: 'La ce oră este cazarea și eliberarea?',
              answer:
                'Cazarea este de la 14:00, eliberarea până la 11:00. Anunțați-ne din timp dacă veniți mai devreme.',
            },
            {
              question: 'Cum rezervăm datele și este nevoie de avans?',
              answer:
                'Completați formularul de pe site sau scrieți-ne în Instagram Direct. Confirmăm disponibilitatea în 20 de minute.',
            },
          ],
        },
        {
          id: 'retreats',
          label: 'Pentru organizatori de retreaturi și grupuri',
          items: [
            {
              question: 'Ce condiții sunt pentru retreaturi de yoga și psihologice?',
              answer:
                'Avem sală luminoasă din lemn cu fereastră panoramică spre munți, teritoriu liniștit în pădure, odăi calde și restaurant propriu.',
            },
            {
              question: 'Pentru câți participanți este potrivită cabana?',
              answer:
                'Suntem orientați spre grupuri intime. Scrieți-ne numărul estimat de persoane și formatul dorit de cazare.',
            },
            {
              question: 'Se poate adapta orarul și meniul restaurantului la programul retreatului?',
              answer:
                'Da, coordonăm din timp orele pentru dejun, prânz și cină și preferințele alimentare ale grupului.',
            },
            {
              question: 'Ajutați cu transferul pentru tot grupul?',
              answer:
                'Da, organizăm transfer de grup de la gară sau punctul de întâlnire până la cabană și înapoi.',
            },
            {
              question: 'Cu cât timp înainte este bine să rezervăm pentru un retreat?',
              answer:
                'Recomandăm să ne contactați cu 3–6 săptămâni înainte, mai ales pentru weekenduri și sezoanele aglomerate.',
            },
          ],
        },
      ],
    },
    bookingModal: {
      eyebrow: 'Solicitare rapidă',
      title: 'Verificați datele libere la GREEN LAND',
      subtitle: 'Lăsați contactele sau alegeți un canal rapid — managerul răspunde în 20 de minute.',
      closeAria: 'Închideți fereastra de rezervare',
      fields: {
        nameLabel: 'Numele dumneavoastră',
        namePlaceholder: 'De ex., Elena',
        contactLabel: 'Telefon sau Telegram / Viber',
        contactPlaceholder: '+380 67 ... sau @username',
        formatLabel: 'Alegeți formatul de cazare',
        datesLabel: 'Date dorite',
        datesPlaceholder: 'De ex., 14–17 ianuarie',
        checkInLabel: 'Sosire',
        checkOutLabel: 'Plecare',
        nightsLabel: 'nopți',
        guestsLabel: 'Număr de oaspeți',
        guestsPlaceholder: 'De ex., 2 adulți și 1 copil',
      },
      formats: {
        'apartments-1-2': 'Apartamente 1 sau 2 (până la 6 oaspeți, bucătărie proprie)',
        'rooms-1-4': 'Camere 1–4 (2 oaspeți, bucătărie comună)',
        'mansard-5-6': 'Camere cu mansardă 5 și 6 (până la 4 oaspeți, fără bucătărie)',
        'apartments-3': 'Apartamentul 3 (până la 4 oaspeți, bucătărie proprie)',
        retreat: 'Retreat / Grup',
      },
      submitLabel: 'Trimiteți cererea',
      submittingLabel: 'Se trimite...',
      validationError: 'Vă rugăm să indicați numele și telefonul sau contactul de mesagerie.',
      dateRangeError: 'Alegeți date valide de sosire și plecare. Plecarea trebuie să fie după sosire.',
      submitError: 'Nu s-a putut trimite formularul. Scrieți-ne pe Instagram Direct sau sunați.',
      successTitle: 'Mulțumim! Am primit cererea dumneavoastră și revenim în 20 de minute',
      successText:
        'Textul cererii este copiat — apăsați butonul de mai jos pentru a-l trimite direct în Instagram Direct.',
      successDirectHint: 'Mesaj pregătit pentru Instagram Direct',
      successDirectCta: 'Trimiteți în Instagram Direct',
      copiedBadge: 'Copiat!',
      orDivider: 'sau contactați instantaneu',
      altDirectButton: 'Scrieți în Instagram Direct',
      altPhoneButton: 'Sunați: +380 67 219 17 17',
      directMessageTemplate: {
        header: 'Bună ziua! Cerere de rezervare de pe site-ul GREEN LAND:',
        format: 'Format',
        dates: 'Date dorite',
        guests: 'Oaspeți',
        name: 'Nume',
        contact: 'Contact',
        notSpecified: 'de precizat',
      },
    },
  },

  pl: {
    topBarStatus: 'Polanica · Bukowel · Otwarte dla rezerwacji',
    navFaq: 'Pytania',
    hero: {
      badge: 'Bukowel (Polanica) · Rodzinny domek wśród lasu świerkowego',
      title: 'Rodzinny wypoczynek w Karpatach z panoramą gór prosto z łóżka',
      subtitle:
        'Drewniany domek GREEN LAND 30 minut od wyciągów Bukowela: przytulne pokoje dla par i rodzin do 6 osób, domowe śniadania w naszej restauracji, cisza lasu i transfer z dworca.',
      bullets: [
        'Panoramiczne okna na Karpaty w każdym pokoju',
        'Własna restauracja ze śniadaniami i kuchnią karpacką',
        'Transfer z dworca na życzenie',
      ],
      ctaPrimary: 'Sprawdź wolne terminy',
      ctaSecondary: 'Wybierz pokój',
      microtext: 'Odpowiadamy w 20 minut · Bez ukrytych prowizji',
    },
    rooms: {
      eyebrow: 'Noclegi',
      title: 'Drewniane pokoje i domki z panoramicznym widokiem na Karpaty',
      text: 'Wybierz wariant idealny na Twój wyjazd — romantyczny weekend we dwoje, rodzinne wakacje z dziećmi lub reset blisko natury.',
      items: [
        {
          id: 'apartments-1-2',
          image: '/media/photo-12.jpg',
          alt: 'Dwupokojowe apartamenty GREEN LAND z naturalnego drewna i prywatnym tarasem z widokiem na Karpaty',
          badge: 'Dla rodziny lub grupy · do 6 osób',
          title: 'Apartamenty 1 i 2',
          text: 'Dwupokojowe apartamenty z naturalnego drewna, wysokimi sufitami i prywatnym tarasem z widokiem na Karpaty. Dwie oddzielne sypialnie i kuchnia z salonem zapewniają każdemu własną przestrzeń, a rano cała rodzina może spotkać się przy stole z panoramą gór.',
          features: [
            'Do 6 osób: 2 łóżka dwuosobowe w osobnych pokojach + 2 miejsca do spania na rozkładanej sofie',
            'Własna kuchnia: płyta grzewcza, czajnik, lodówka i naczynia (wygodna dla rodzin z małymi dziećmi)',
            'Prywatny taras z widokiem na góry i wschody słońca',
            'Własna łazienka, ręczniki, suszarka do włosów i kosmetyki',
          ],
          price: 'od 6 000 ₴ / noc',
          cta: 'Sprawdź terminy i cenę',
        },
        {
          id: 'rooms-1-4',
          image: '/media/photo-10.jpg',
          alt: 'Jasny drewniany pokój z szerokim łóżkiem dwuosobowym i panoramicznym widokiem na góry',
          badge: 'Dla par lub pary z dzieckiem · 2–3 osoby',
          title: 'Pokoje 1, 2, 3 i 4',
          text: 'Jasne pokoje wykończone ciepłym naturalnym drewnem, stworzone z myślą o niespiesznych porankach i spokojnych wieczorach. Obudź się przy pierwszych promieniach słońca wpadających przez panoramiczne okna, a kawę wypij na tarasie w ciszy świerkowego lasu. Pokoje 1 i 2 mają dodatkowo łóżko przy oknie z widokiem na góry — przytulne miejsce dla trzeciego gościa. Dzieci uwielbiają je najbardziej: mogą podziwiać ośnieżone stoki, nie wstając z łóżka.',
          features: [
            '2 osoby: szerokie łóżko dwuosobowe w każdym z pokoi 1, 2, 3 i 4',
            'Pokoje 1 i 2 mają dodatkowo łóżko przy oknie z widokiem na góry — przytulne miejsce dla trzeciego gościa; do 3 osób',
            'Wyjście na wspólny taras z widokiem na zbocza',
            'Wspólna kuchnia z salonem dla wszystkich pokoi: płyta, czajnik, lodówka i naczynia',
            'Własna łazienka, ręczniki i kosmetyki',
          ],
          price: 'od 2 800 ₴ / noc · w zależności od sezonu',
          cta: 'Zarezerwuj pokój',
        },
        {
          id: 'mansard-5-6',
          image: '/media/photo-14.jpg',
          alt: 'Dwupoziomowy pokój z antresolą 5 i 6 pod drewnianym dachem z oknem w niebo',
          badge: 'Dla czworga przyjaciół · 4 osoby',
          title: 'Dwupoziomowe pokoje z antresolą 5 i 6 pod drewnianym dachem',
          text: 'Klimatyczny pokój pod skośnym dachem z oknem dachowym na gwiazdy. Wygodne łóżko małżeńskie oraz dwa osobne łóżka na antresoli.',
          features: [
            '4 osoby (łóżko małżeńskie oraz dwa osobne wygodne łóżka)',
            'Okno dachowe z widokiem na niebo',
            'Maksymalna cisza i zapach naturalnego drewna',
            'Komplet ręczników, mini-lodówka i czajnik (bez pełnej kuchni — domowe posiłki zamówisz w restauracji)',
          ],
          price: 'od 3 000 ₴ / noc',
          cta: 'Sprawdź dostępność',
        },
        {
          id: 'apartments-3',
          image: '/media/photo-11.jpg',
          alt: 'Apartament 3 z naturalnego drewna z prywatnym tarasem i widokiem na góry',
          badge: 'Dla rodziny z dzieckiem · do 4 osób',
          title: 'Apartament 3',
          text: 'Dwupokojowy apartament z naturalnego drewna i prywatnym tarasem. Spokojne miejsce dla rodziny: osobna sypialnia dla rodziców, a dzieci mogą wygodnie odpoczywać w salonie.',
          features: [
            'Do 4 osób: łóżko dwuosobowe + 2 miejsca do spania na rozkładanej sofie',
            'Własna kuchnia, wygodna do przygotowywania posiłków dla dzieci',
            'Prywatny taras z widokiem na góry i wschody słońca',
            'Własna łazienka, ręczniki, suszarka do włosów i kosmetyki',
          ],
          price: 'od 5 000 ₴ / noc · w zależności od sezonu',
          cta: 'Sprawdź terminy i cenę',
        },
      ],
      usefulInfoTitle: 'Co zawiera cena i przydatne informacje o pobycie',
      usefulInfoItems: [
        {
          label: 'W cenie pobytu',
          text: 'Pościel, ręczniki, suszarka do włosów, kosmetyki i środki higieniczne, Wi-Fi oraz autonomiczne zasilanie zapewniające komfort podczas przerw w dostawie prądu.',
        },
        {
          label: 'Usługi dodatkowo płatne',
          text: 'Posiłki w restauracji GREEN LAND oraz transfer z dworca do domku.',
        },
        {
          label: 'Po wcześniejszym uzgodnieniu',
          text: 'Wcześniejsze zameldowanie jest możliwe w zależności od dostępności pokoju i po wcześniejszym uzgodnieniu.',
        },
        {
          label: 'Pobyt z dziećmi',
          text: 'Spokojna okolica blisko lasu; dla rodzin dostępne są apartamenty z własną kuchnią.',
        },
      ],
      promoCta: 'Sprawdź wolne terminy',
    },
    retreats: {
      badge: 'Dla organizatorów warsztatów, nauczycieli jogi i psychologów · Wyjazdy grupowe w Karpatach',
      title: 'Przestrzeń w Polanicy na warsztaty i grupy terapeutyczne, gdzie skupiasz się na uczestnikach, a nie na logistyce',
      subtitle:
        'Rodzinny domek GREEN LAND blisko Bukowela stworzono z myślą o kameralnych grupach w ciszy lasu: sala z panoramicznym oknem, posiłki według harmonogramu, noclegi i pomoc w transferze.',
      advantages: [
        {
          title: 'Kameralna atmosfera i prywatność',
          text: 'Niewielki format wśród natury bez tłumów — uczestnikom łatwiej się odprężyć i wejść w praktykę.',
        },
        {
          title: 'Jasna sala z widokiem na góry',
          text: 'Wnętrze z naturalnego drewna i panoramicznych okien idealne na poranną jogę, oddech, medytację i sesje grupowe.',
        },
        {
          title: 'Posiłki dopasowane do rytmu zajęć',
          text: 'Ustalamy menu z wyprzedzeniem: lekkie śniadania przed praktyką, sycące obiady i kolacje w restauracji domku.',
        },
        {
          title: 'Wsparcie logistyczne przyjazdu',
          text: 'Pomagamy skoordynować odbiór i transfer uczestników z dworca, aby cała grupa dotarła bez stresu.',
        },
      ],
      stepsTitle: 'Jak wygląda organizacja wyjazdu',
      steps: [
        { title: 'Wysyłasz zapytanie', text: 'terminy, orientacyjna liczba osób i format warsztatu.' },
        { title: 'Ustalamy szczegóły', text: 'dobieramy pokoje, godziny posiłków, salę i transfer.' },
        { title: 'Potwierdzamy rezerwację', text: 'skupiasz się na grupie, a my dbamy o gościnność.' },
      ],
      ctaPrimary: 'Zapytaj o warunki i terminy dla grupy',
      ctaSecondary: 'Omów format warsztatu w Direct',
    },
    faq: {
      eyebrow: 'Pytania i odpowiedzi',
      title: 'Najczęstsze pytania',
      subtitle: 'Wszystko, co warto wiedzieć przed rezerwacją rodzinnego pobytu lub grupowego wyjazdu.',
      tabs: [
        {
          id: 'families',
          label: 'Dla rodzin i pobytów indywidualnych',
          items: [
            {
              question: 'Jak blisko ośrodka Bukowel znajduje się domek?',
              answer:
                'Znajdujemy się w Polanicy (ul. Rosysz 648-W) na spokojnym zboczu wśród świerków — około 20 minut autem od wyciągów Bukowela, z dala od zgiełku głównych dróg.',
            },
            {
              question: 'Który pokój najlepiej wybrać dla rodziny z dziećmi?',
              answer:
                'Dla maksymalnie 4 osób najwygodniejszy będzie Apartament 3 z własną kuchnią i tarasem z widokiem na góry. Dla większych rodzin do 6 osób polecamy dwupokojowe Apartamenty 1 lub 2.',
            },
            {
              question: 'Jak wygląda wyżywienie na miejscu?',
              answer:
                'W GREEN LAND działa własna przytulna restauracja (codziennie 09:00–20:00) z kuchnią domową i karpacką. Śniadania najlepiej zamawiać poprzedniego wieczoru.',
            },
            {
              question: 'Czy pomagacie w dojeździe z dworca kolejowego?',
              answer:
                'Tak, za dodatkową opłatą organizujemy transfer z dworca prosto do GREEN LAND i z powrotem. Podaj datę i godzinę przyjazdu przy rezerwacji.',
            },
            {
              question: 'O której godzinie jest zameldowanie i wymeldowanie?',
              answer:
                'Doba trwa od 14:00 do 11:00 następnego dnia. Jeśli przyjeżdżasz wcześniej, daj nam znać z wyprzedzeniem.',
            },
            {
              question: 'Jak zarezerwować termin i czy wymagana jest przedpłata?',
              answer:
                'Wyślij szybkie zgłoszenie na stronie lub napisz na Instagram Direct. Potwierdzimy dostępność w 20 minut i prześlemy warunki rezerwacji.',
            },
          ],
        },
        {
          id: 'retreats',
          label: 'Dla organizatorów warsztatów i grup',
          items: [
            {
              question: 'Jakie warunki oferujecie na warsztaty jogi i psychologii?',
              answer:
                'Oferujemy jasną drewnianą salę z panoramicznym oknem na góry, cichy teren leśny, przytulne pokoje i własną restaurację.',
            },
            {
              question: 'Dla jakiej liczby uczestników przeznaczony jest obiekt?',
              answer:
                'Specjalizujemy się w kameralnych grupach. Napisz do nas szacowaną liczbę gości i preferowane zakwaterowanie, a przygotujemy układ pokoi.',
            },
            {
              question: 'Czy godziny i menu restauracji można dopasować do planu warsztatu?',
              answer:
                'Tak, dla grup ustalamy indywidualne godziny śniadań, obiadów i kolacji oraz preferencje żywieniowe.',
            },
            {
              question: 'Czy pomagacie z transferem dla całej grupy?',
              answer:
                'Tak, pomagamy zorganizować grupowy transfer z dworca lub miejsca zbiórki pod domek i z powrotem.',
            },
            {
              question: 'Z jakim wyprzedzeniem najlepiej rezerwować termin na warsztat?',
              answer:
                'Najlepiej odezwać się 3–6 tygodni przed planowanym terminem, zwłaszcza w weekendy i w sezonie.',
            },
          ],
        },
      ],
    },
    bookingModal: {
      eyebrow: 'Szybkie zapytanie',
      title: 'Sprawdź wolne terminy w GREEN LAND',
      subtitle: 'Zostaw kontakt lub wybierz szybką wiadomość — odpowiemy w ciągu 20 minut.',
      closeAria: 'Zamknij okno rezerwacji',
      fields: {
        nameLabel: 'Twoje imię',
        namePlaceholder: 'Np. Olena',
        contactLabel: 'Telefon lub Telegram / Viber',
        contactPlaceholder: '+380 67 ... lub @username',
        formatLabel: 'Wybierz format noclegu',
        datesLabel: 'Planowane daty',
        datesPlaceholder: 'Np. 14–17 stycznia',
        checkInLabel: 'Przyjazd',
        checkOutLabel: 'Wyjazd',
        nightsLabel: 'nocy',
        guestsLabel: 'Liczba osób',
        guestsPlaceholder: 'Np. 2 dorosłych i dziecko',
      },
      formats: {
        'apartments-1-2': 'Apartamenty 1 lub 2 (do 6 osób, własna kuchnia)',
        'rooms-1-4': 'Pokoje 1–4 (2 osoby, wspólna kuchnia)',
        'mansard-5-6': 'Pokoje z antresolą 5 i 6 (do 4 osób, bez kuchni)',
        'apartments-3': 'Apartament 3 (do 4 osób, własna kuchnia)',
        retreat: 'Warsztat / Grupa',
      },
      submitLabel: 'Wyślij zapytanie',
      submittingLabel: 'Wysyłanie...',
      validationError: 'Podaj imię oraz numer telefonu lub komunikator do odpowiedzi.',
      dateRangeError: 'Wybierz prawidłowe daty przyjazdu i wyjazdu. Wyjazd musi przypadać po przyjeździe.',
      submitError: 'Nie udało się wysłać formularza. Napisz na Instagram Direct lub zadzwoń.',
      successTitle: 'Dziękujemy! Otrzymaliśmy zapytanie i skontaktujemy się w ciągu 20 minut',
      successText:
        'Treść zapytania została skopiowana — kliknij poniżej, aby wysłać ją w Instagram Direct.',
      successDirectHint: 'Wiadomość gotowa do wysłania w Direct',
      successDirectCta: 'Wyślij na Instagram Direct',
      copiedBadge: 'Skopiowano!',
      orDivider: 'lub skontaktuj się od razu',
      altDirectButton: 'Napisz na Instagram Direct',
      altPhoneButton: 'Zadzwoń: +380 67 219 17 17',
      directMessageTemplate: {
        header: 'Dzień dobry! Zapytanie o rezerwację ze strony GREEN LAND:',
        format: 'Format',
        dates: 'Daty',
        guests: 'Goście',
        name: 'Imię',
        contact: 'Kontakt',
        notSpecified: 'do uzgodnienia',
      },
    },
  },
}