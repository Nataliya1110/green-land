import type { Locale } from './i18n'

type RouteItem = { title: string; distance: string; description: string }
type RouteCopy = {
  eyebrow: string; title: string; intro: string; intro2: string
  start: string; car: string; walk: string
  groups: [{ title: string; items: RouteItem[] }, { title: string; items: RouteItem[] }, { title: string; items: RouteItem[] }]
  important: string; importantText: string; tipsEyebrow: string; tipsTitle: string
  reminders: [{ title: string; text: string }, { title: string; text: string }, { title: string; text: string }]
  ctaTitle: string; ctaText: string; ctaButton: string
}

const en: RouteCopy = {
  eyebrow: 'GREEN LAND · POLYANYTSYA · BUKOVEL',
  title: 'Routes and places to explore near Green Land Chalet',
  intro: 'Bukovel is much more than a ski resort. It is a lively Carpathian destination with something for every pace: mountain adventures, forest walks and quiet moments in a hot tub under the open sky.',
  intro2: 'Here are ideas for making your stay a real adventure. From Green Land Chalet at 648-B Roshysh Street, Polyanytsya, many destinations are within easy reach.',
  start: 'Start: Green Land Chalet', car: 'Driving routes', walk: 'Hiking routes',
  groups: [
    { title: 'Around Bukovel: from easy-going fun to an adrenaline rush', items: [
      { title: 'Bukovel Resort (slopes, lifts and panoramic views)', distance: 'Approx. 3–5 km · 8–15 min by car', description: 'Ski and snowboard in winter; in warmer months, take the lifts for sweeping Carpathian views and coffee above the clouds.' },
      { title: 'Bukovel zipline', distance: 'Approx. 3–4 km · 8–15 min by car', description: 'A fast ride on a cable above the resort slopes, with wide-open views and a little rush of excitement.' },
      { title: 'Speed Fun alpine coaster', distance: 'Approx. 3–4 km · 8–15 min by car', description: 'A mountain coaster winding through the Carpathian forest. Control your own speed and enjoy the turns and scenery.' },
      { title: 'ATV rides in Polyanytsya and nearby', distance: 'Approx. 1–5 km to starting points · 5–15 min by car; rides last from 1 hour', description: 'Follow forest roads and mountain climbs with an instructor, stopping at scenic viewpoints along the way.' },
      { title: 'Meet huskies and try a dog sled ride at Husky House', distance: 'Approx. 3–4 km · 8–15 min by car', description: 'Meet energetic Siberian huskies, take photos and, in winter, enjoy a forest ride with a dog team.' },
      { title: 'Relax in a traditional Carpathian hot tub', distance: 'Approx. 0–5 km · 2–15 min by car, depending on the complex', description: 'Soak outdoors in hot water with pine branches and herbs, admire the mountains and cool off in a cold plunge pool.' },
      { title: 'Lake of Youth', distance: 'Approx. 3–5 km · 10–15 min by car', description: 'A pleasant place for a waterside walk, a sunset and a slower pace.' },
      { title: 'Hutsul Land ethnopark', distance: 'Approx. 4–5 km · 10–15 min by car', description: 'Explore traditional Hutsul houses, folk crafts and a small petting zoo — a fun stop for adults and children.' },
      { title: 'MAVKA Water Park', distance: 'Approx. 4–5 km · 10–15 min by car', description: 'A good plan for rainy or snowy weather, with warm pools and water slides.' },
    ]},
    { title: 'Hiking routes for those who like to earn their dinner', items: [
      { title: 'Mount Khomyak', distance: 'Trailheads 5–12 km away · 10–25 min by car; 4–6 hours return hike', description: 'A much-loved day hike through forest and rocky slopes, rewarded with wide views over the Gorgany range.' },
      { title: 'Mount Syniak', distance: 'Foot of the mountain / trailhead 3–6 km away · 10–15 min by car; 4–6+ hours return', description: 'A forest trail leads to an open rocky ridge at 1,665 m, with views of neighbouring peaks and the resort valley.' },
      { title: 'Zhenetskyi Huk Waterfall near Tatariv', distance: 'Trail entrance 14–16 km away · 25–30 min by car; 1–1.5 hours walk each way', description: 'A scenic forest walk alongside a mountain river leads to a powerful waterfall, without a demanding summit climb.' },
    ]},
    { title: 'Half-day and full-day trips for a change of scenery', items: [
      { title: 'Yaremche — a classic Carpathian town', distance: 'Approx. 30–35 km · 40–50 min by car', description: 'Visit Probiy Waterfall, browse local craft stalls and try traditional banosh and mushroom soup.' },
      { title: 'Gedzo Legend Park (Yaremche, 6A I. Petrasha St.)', distance: 'Approx. 30–35 km · 40–50 min by car', description: 'A fairytale-style village near Probiy Waterfall, with photo spots, interactive areas and a mini zoo.' },
      { title: 'Mons Snail Farm (Deliatyn, 132 Tarasa Shevchenka St.)', distance: 'Approx. 40–45 km · 55–65 min by car', description: 'Visit a real snail farm and taste local delicacies. Combine the stop with Yaremche and check opening hours in advance.' },
      { title: 'Climb Mount Hoverla — an advanced, full-day hike', distance: 'Zarosliak base approx. 30–35 km · 50–65 min by car; ascent and descent 4.5–6.5 hours', description: 'At 2,061 m, Hoverla is Ukraine’s highest peak. Set off early and bring proper hiking shoes, water and a windproof layer.' },
    ]},
  ],
  important: 'Before you set off',
  importantText: 'Distances and travel times are approximate estimates by car from Green Land Chalet, 648-B Roshysh Street, Polyanytsya. They may vary with mountain road conditions, season, weather and traffic.',
  tipsEyebrow: 'Tips for guests', tipsTitle: 'A few friendly reminders before setting off',
  reminders: [
    { title: 'Mountains have their own schedule', text: 'Even a sunny morning can turn into changing weather by afternoon. Start hikes in the first half of the day.' },
    { title: 'Good footwear matters', text: 'Leave smooth-soled trainers for cafés. Choose comfortable shoes with good grip for waterfalls and mountain trails.' },
    { title: 'Stay on marked trails and keep your power bank charged', text: 'That way, the only adventures will be great photos and a pleasant tiredness over tea back at the chalet.' },
  ],
  ctaTitle: 'Plan your Carpathian adventure',
  ctaText: 'After a day out exploring, return to the warmth of natural wood and the comfort of GREEN LAND.',
  ctaButton: 'Explore accommodation',
}

const ro: RouteCopy = {
  eyebrow: 'GREEN LAND · POLIANYȚIA · BUKOVEL',
  title: 'Trasee și locuri de vizitat lângă Green Land Chalet',
  intro: 'Bukovel este mai mult decât o stațiune de schi. Este o destinație vie în Carpați, cu activități pentru orice ritm: aventuri montane, plimbări prin pădure și momente liniștite într-un ciubăr fierbinte sub cerul liber.',
  intro2: 'Iată câteva idei pentru o vacanță plină de experiențe. De la Green Land Chalet, str. Rosiș, 648-B, Polianyția, multe locuri sunt ușor accesibile.',
  start: 'Start: Green Land Chalet', car: 'Trasee cu mașina', walk: 'Trasee pietonale',
  groups: [
    { title: 'În jurul stațiunii Bukovel: de la distracție relaxată la adrenalină', items: [
      { title: 'Stațiunea Bukovel (pârtii, teleschiuri și panorame)', distance: 'Aprox. 3–5 km · 8–15 min cu mașina', description: 'Iarna — schi și snowboard; în sezonul cald — urcați cu instalațiile pe cablu pentru panorame superbe și o cafea deasupra norilor.' },
      { title: 'Tiroliana Bukovel', distance: 'Aprox. 3–4 km · 8–15 min cu mașina', description: 'O coborâre rapidă pe cablu deasupra pantelor stațiunii, cu priveliști largi și un strop de adrenalină.' },
      { title: 'Alpine coaster Speed Fun', distance: 'Aprox. 3–4 km · 8–15 min cu mașina', description: 'O sanie de munte pe șine, prin pădurea carpatică. Controlați viteza și bucurați-vă de curbe și peisaje.' },
      { title: 'Plimbări cu ATV-ul în Polianyția și împrejurimi', distance: 'Aprox. 1–5 km până la punctele de plecare · 5–15 min cu mașina; de la 1 oră', description: 'Explorați drumurile forestiere și urcările montane alături de un instructor, cu opriri la puncte panoramice.' },
      { title: 'Întâlnire cu husky și plimbare cu sania la Husky House', distance: 'Aprox. 3–4 km · 8–15 min cu mașina', description: 'Cunoașteți husky siberieni energici, faceți fotografii și, iarna, porniți într-o plimbare prin pădure cu sania trasă de câini.' },
      { title: 'Relaxare în ciubăr tradițional carpatic', distance: 'Aprox. 0–5 km · 2–15 min cu mașina, în funcție de complex', description: 'Relaxați-vă în apă fierbinte în aer liber, cu crengi de brad și plante aromatice, apoi răcoriți-vă în bazinul rece.' },
      { title: 'Lacul Tinereții', distance: 'Aprox. 3–5 km · 10–15 min cu mașina', description: 'Un loc plăcut pentru o plimbare pe malul apei și pentru a admira apusul în tihnă.' },
      { title: 'Parcul etnografic Hutsul Land', distance: 'Aprox. 4–5 km · 10–15 min cu mașina', description: 'Descoperiți case tradiționale huțule, meșteșuguri populare și o mică grădină zoologică de contact.' },
      { title: 'Parcul acvatic MAVKA', distance: 'Aprox. 4–5 km · 10–15 min cu mașina', description: 'O alegere bună pentru zilele ploioase sau cu ninsoare: piscine încălzite și tobogane acvatice.' },
    ]},
    { title: 'Trasee montane pentru cei care vor să-și câștige cina', items: [
      { title: 'Muntele Khomiak', distance: 'Poteci la 5–12 km · 10–25 min cu mașina; tur dus-întors 4–6 ore', description: 'O drumeție de o zi îndrăgită, prin pădure și zone stâncoase, răsplătită cu panorame asupra masivului Gorgany.' },
      { title: 'Muntele Syniak', distance: 'Poalele muntelui / startul traseului la 3–6 km · 10–15 min cu mașina; 4–6+ ore dus-întors', description: 'Poteca prin pădure ajunge pe o creastă stâncoasă deschisă, la 1.665 m, cu vedere spre vârfurile vecine și valea stațiunii.' },
      { title: 'Cascada Zhenetskyi Huk, lângă Tatariv', distance: 'Intrarea pe traseu la 14–16 km · 25–30 min cu mașina; 1–1,5 ore pe jos într-un sens', description: 'O plimbare frumoasă prin pădure, de-a lungul râului de munte, duce la o cascadă impresionantă.' },
    ]},
    { title: 'Excursii de jumătate de zi sau de o zi întreagă', items: [
      { title: 'Yaremche — un oraș carpatic autentic', distance: 'Aprox. 30–35 km · 40–50 min cu mașina', description: 'Vizitați cascada Probiy, târgul de artizanat și gustați banosh tradițional și supă de ciuperci.' },
      { title: 'Parcul Legendelor Gedzo (Yaremche, str. I. Petrasha 6A)', distance: 'Aprox. 30–35 km · 40–50 min cu mașina', description: 'Un orășel de poveste lângă cascada Probiy, cu decoruri foto, zone interactive și mini-grădină zoologică.' },
      { title: 'Ferma de melci Mons Snail (Deliatyn, str. Tarasa Șevcenko 132)', distance: 'Aprox. 40–45 km · 55–65 min cu mașina', description: 'Vizitați o fermă de melci și degustați delicatese. Puteți combina oprirea cu Yaremche; verificați programul în avans.' },
      { title: 'Ascensiune pe Hoverla — traseu avansat de o zi', distance: 'Baza Zarosliak la aprox. 30–35 km · 50–65 min cu mașina; urcare și coborâre 4,5–6,5 ore', description: 'Cu 2.061 m, Hoverla este cel mai înalt vârf al Ucrainei. Plecați devreme și luați încălțăminte de drumeție, apă și o jachetă antivânt.' },
    ]},
  ],
  important: 'Important înainte de plecare',
  importantText: 'Distanțele și timpii sunt estimări pentru deplasarea cu mașina de la Green Land Chalet, str. Rosiș, 648-B, Polianyția. Pot varia în funcție de drumuri, sezon, vreme și trafic.',
  tipsEyebrow: 'Sfaturi pentru oaspeți', tipsTitle: 'Câteva recomandări înainte de plecare',
  reminders: [
    { title: 'Munții au propriul program', text: 'Chiar dacă dimineața este soare, vremea se poate schimba după-amiaza. Porniți în drumeții în prima parte a zilei.' },
    { title: 'Încălțămintea contează', text: 'Alegeți pantofi comozi, cu aderență bună, pentru traseele spre cascade și vârfuri.' },
    { title: 'Rămâneți pe traseele marcate', text: 'Păstrați telefonul încărcat și luați o baterie externă, pentru ca aventura să rămână una plăcută.' },
  ],
  ctaTitle: 'Planificați-vă aventura în Carpați',
  ctaText: 'După o zi plină de descoperiri, reveniți la căldura lemnului natural și confortul GREEN LAND.',
  ctaButton: 'Alegeți cazarea',
}

const pl: RouteCopy = {
  eyebrow: 'GREEN LAND · POLANICA · BUKOWEL',
  title: 'Trasy i ciekawe miejsca w pobliżu Green Land Chalet',
  intro: 'Bukowel to znacznie więcej niż ośrodek narciarski. To tętniące życiem miejsce w Karpatach, które oferuje zarówno górskie przygody, leśne spacery, jak i spokojny relaks w gorącej bani pod gołym niebem.',
  intro2: 'Oto kilka pomysłów na udany pobyt. Z Green Land Chalet przy ul. Rosysh 648-B w Polanicy wiele atrakcji znajduje się w zasięgu krótkiej przejażdżki.',
  start: 'Start: Green Land Chalet', car: 'Trasy samochodowe', walk: 'Trasy piesze',
  groups: [
    { title: 'Wokół Bukowela: od spokojnej zabawy po adrenalinę', items: [
      { title: 'Ośrodek Bukowel (stoki, wyciągi i panoramy)', distance: 'Ok. 3–5 km · 8–15 min samochodem', description: 'Zimą narty i snowboard, a w cieplejszych miesiącach wyciągi i szerokie panoramy Karpat oraz kawa ponad chmurami.' },
      { title: 'Tyrolka w Bukowelu', distance: 'Ok. 3–4 km · 8–15 min samochodem', description: 'Szybki zjazd na linie nad stokami ośrodka, z rozległymi widokami i dawką emocji.' },
      { title: 'Kolejka górska Speed Fun', distance: 'Ok. 3–4 km · 8–15 min samochodem', description: 'Górski tor saneczkowy wijący się przez karpacki las. Samodzielnie kontrolujesz prędkość i podziwiasz zakręty.' },
      { title: 'Przejażdżki quadami w Polanicy i okolicy', distance: 'Ok. 1–5 km do punktów startowych · 5–15 min samochodem; od 1 godziny', description: 'Leśne drogi i górskie podjazdy z instruktorem oraz postoje w punktach widokowych.' },
      { title: 'Spotkanie z husky i przejażdżka saniami w Husky House', distance: 'Ok. 3–4 km · 8–15 min samochodem', description: 'Poznaj energiczne husky syberyjskie, zrób zdjęcia, a zimą wybierz się na leśną przejażdżkę psim zaprzęgiem.' },
      { title: 'Relaks w tradycyjnej karpackiej bani', distance: 'Ok. 0–5 km · 2–15 min samochodem, zależnie od obiektu', description: 'Odpocznij w gorącej wodzie pod gołym niebem, wśród gałązek sosny i ziół, a potem schłodź się w zimnej kąpieli.' },
      { title: 'Jezioro Młodości', distance: 'Ok. 3–5 km · 10–15 min samochodem', description: 'Przyjemne miejsce na spokojny spacer nad wodą i podziwianie zachodu słońca.' },
      { title: 'Park etnograficzny Hutsul Land', distance: 'Ok. 4–5 km · 10–15 min samochodem', description: 'Zobacz tradycyjne domy Hucułów, rzemiosło ludowe i małe zoo kontaktowe.' },
      { title: 'Park wodny MAVKA', distance: 'Ok. 4–5 km · 10–15 min samochodem', description: 'Dobry pomysł na deszczowy lub śnieżny dzień: ciepłe baseny i zjeżdżalnie wodne.' },
    ]},
    { title: 'Piesze szlaki dla tych, którzy lubią zasłużyć na kolację', items: [
      { title: 'Góra Chomiak', distance: 'Początki szlaków 5–12 km · 10–25 min samochodem; 4–6 godz. w obie strony', description: 'Popularna jednodniowa wędrówka przez las i skaliste zbocza, nagrodzona panoramą pasma Gorganów.' },
      { title: 'Góra Syniak', distance: 'Podnóże / początek szlaku 3–6 km · 10–15 min samochodem; 4–6+ godz. w obie strony', description: 'Leśna ścieżka prowadzi na otwarty skalisty grzbiet na wysokości 1665 m, z widokiem na sąsiednie szczyty i dolinę ośrodka.' },
      { title: 'Wodospad Żenecki Huk koło Tatarowa', distance: 'Wejście na szlak 14–16 km · 25–30 min samochodem; 1–1,5 godz. pieszo w jedną stronę', description: 'Malowniczy spacer leśną drogą wzdłuż górskiej rzeki prowadzi do imponującego wodospadu.' },
    ]},
    { title: 'Wycieczki na pół dnia lub cały dzień', items: [
      { title: 'Jaremcze — klasyczne karpackie miasteczko', distance: 'Ok. 30–35 km · 40–50 min samochodem', description: 'Odwiedź wodospad Probiy, targ rękodzieła i spróbuj tradycyjnego banoszu oraz zupy grzybowej.' },
      { title: 'Park Legend Gedzo (Jaremcze, ul. I. Petrasha 6A)', distance: 'Ok. 30–35 km · 40–50 min samochodem', description: 'Bajkowa osada niedaleko wodospadu Probiy, z miejscami do zdjęć, atrakcjami interaktywnymi i mini zoo.' },
      { title: 'Farma ślimaków Mons Snail (Delatyn, ul. Tarasa Szewczenki 132)', distance: 'Ok. 40–45 km · 55–65 min samochodem', description: 'Odwiedź farmę ślimaków i spróbuj lokalnych przysmaków. Możesz połączyć wizytę z wycieczką do Jaremcza; sprawdź godziny otwarcia.' },
      { title: 'Wejście na Howerlę — całodniowy szlak dla zaawansowanych', distance: 'Baza Zarosliak ok. 30–35 km · 50–65 min samochodem; wejście i zejście 4,5–6,5 godz.', description: 'Howerla ma 2061 m i jest najwyższym szczytem Ukrainy. Wyrusz wcześnie, zabierz buty trekkingowe, wodę i kurtkę przeciwwiatrową.' },
    ]},
  ],
  important: 'Ważne przed wyjazdem',
  importantText: 'Odległości i czasy są orientacyjne dla przejazdu samochodem z Green Land Chalet, ul. Rosysh 648-B w Polanicy. Mogą się zmieniać zależnie od stanu dróg, pory roku, pogody i natężenia ruchu.',
  tipsEyebrow: 'Porady dla gości', tipsTitle: 'Kilka wskazówek przed wyruszeniem w drogę',
  reminders: [
    { title: 'Góry mają własny rytm', text: 'Nawet słoneczny poranek może zmienić się w kapryśną pogodę. Na szlak najlepiej wyruszyć przed południem.' },
    { title: 'Dobre obuwie to podstawa', text: 'Na szlaki i do wodospadów wybierz wygodne buty z dobrą przyczepnością.' },
    { title: 'Trzymaj się oznakowanych szlaków', text: 'Miej naładowany telefon i powerbank, aby przygoda zakończyła się miłymi wspomnieniami.' },
  ],
  ctaTitle: 'Zaplanuj swoją karpacką przygodę',
  ctaText: 'Po dniu pełnym wrażeń wróć do ciepła naturalnego drewna i odpoczynku w GREEN LAND.',
  ctaButton: 'Wybierz nocleg',
}

export const routePageTranslations: Record<Exclude<Locale, 'uk'>, RouteCopy> = {
  en, ro, md: ro, pl,
}
