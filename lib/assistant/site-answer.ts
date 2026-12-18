import type { Locale } from '@/lib/i18n'
import { conversionContent } from '@/lib/i18n-conversion'

// Answers are taken from the same FAQ shown on the website.
const topics = [
  { pattern: /трансфер|вокзал|потяг|поезд|станц|transfer|train|station|dworc|poci[aą]g|transferul|tren|gar[aă]/i, tab: 0, item: 3 },
  { pattern: /тварин|улюблен|питом|животн|собак|кот[а-яіїєґ]*\b|\bpets?\b|dogs?|zwierz|pupil|animal|c[aâ]ine/i, tab: 0, item: 6 },
  { pattern: /за[їе]зд|ви[їе]зд|выезд|зазд|check.?in|check.?out|zameld|wymeld|cazare.*or|ora.*cazare/i, tab: 0, item: 4 },
  { pattern: /витяг|подъемник|підйомник|сколько.*буковел|до буковел|bukovel|bukowel|ski resort/i, tab: 0, item: 0 },
  { pattern: /ретрит|ретрит[а-яіїєґ]*|йог|retreat|yoga|warsztat|retre[it]+|psiholog/i, tab: 1, item: 0 },
  { pattern: /ресторан|снідан|харчув|меню|обід|вечер|завтрак|питан|restaurant|breakfast|dining|food|śniadan|wyżyw|restaurac|mas[aă]|dejun|aliment/i, tab: 0, item: 2 },
  { pattern: /діт|дитин|дет[ие]|семь[яи]|родин|сім[’']|children|family|kids|dzie[cć]|rodzin|copi[ií]|famil/i, tab: 0, item: 1 },
  { pattern: /броню|брон[ьи]|резерв|book|reserv|rezerw/i, tab: 0, item: 5 },
] as const

const discount: Record<Locale, string> = {
  uk: 'За бронювання проживання через сайт GREEN LAND діє знижка 5%. Остаточну ціну та наявність підтвердить адміністратор.',
  en: 'Direct accommodation requests through the GREEN LAND website receive a 5% discount. The administrator confirms the final price and availability.',
  ro: 'Rezervările de cazare prin site-ul GREEN LAND beneficiază de o reducere de 5%. Administratorul confirmă prețul final și disponibilitatea.',
  md: 'Rezervările de cazare prin site-ul GREEN LAND beneficiază de o reducere de 5%. Administratorul confirmă prețul final și disponibilitatea.',
  pl: 'Rezerwacja noclegu przez stronę GREEN LAND daje 5% rabatu. Administrator potwierdza ostateczną cenę i dostępność.',
}

const priceNote: Record<Locale, string> = {
  uk: 'Ціни на сайті починаються від наведених сум. Актуальну ціну та наявність підтвердить адміністратор.',
  en: 'Website starting prices are shown below. The administrator confirms current prices and availability.',
  ro: 'Mai jos sunt tarifele de pornire de pe site. Administratorul confirmă prețurile actuale și disponibilitatea.',
  md: 'Mai jos sunt tarifele de pornire de pe site. Administratorul confirmă prețurile actuale și disponibilitatea.',
  pl: 'Poniżej ceny wyjściowe ze strony. Aktualną cenę i dostępność potwierdzi administrator.',
}

export function findSiteAnswer(question: string, locale: Locale): string | undefined {
  if (/знижк|скидк|discount|reducere|reduc[aț]|zni[żz]k|rabat|5\s*%/i.test(question)) return discount[locale]
  const topic = topics.find(({ pattern }) => pattern.test(question))
  if (!topic && /ц[іе]н|стоим|варт[іо]ст|price|cost|pre[tț]|cena|ceny|ile koszt/i.test(question)) {
    const rooms = conversionContent[locale].rooms.items
    return [priceNote[locale], ...rooms.map((room) => `${room.title} — ${room.price}`)].join('\n')
  }
  if (!topic) return undefined
  return conversionContent[locale].faq.tabs[topic.tab].items[topic.item]?.answer
}
