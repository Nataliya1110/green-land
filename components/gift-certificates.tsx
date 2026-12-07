'use client'

import { useState } from 'react'
import { BedDouble, Check, Gift, Heart, Send, Users, Utensils } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'

const copy = {
  uk: {
    eyebrow: 'Подаруйте відпочинок у Карпатах',
    title: 'Подарункові сертифікати GREEN LAND',
    intro: 'Подарунок, який перетворюється на спогади: відпочинок у шале, романтичний вікенд, сімейна подорож або вечеря в нашому ресторані.',
    cards: [
      { id: 'stay', title: 'Відпочинок у шале', text: 'Сертифікат на проживання в GREEN LAND.', icon: 'bed' },
      { id: 'romantic', title: 'Романтичний вікенд', text: 'Час удвох серед карпатської природи.', icon: 'heart' },
      { id: 'family', title: 'Сімейний відпочинок', text: 'Теплі спільні миті для всієї родини.', icon: 'family' },
      { id: 'restaurant', title: 'Ресторан GREEN LAND', text: 'Подаруйте смачну зустріч і карпатську кухню.', icon: 'food' },
    ],
    formTitle: 'Замовити сертифікат',
    formText: 'Залиште контакти та побажання. Менеджер уточнить номінал, оплату й підготує електронний сертифікат із персональним привітанням.',
    typeLabel: 'Оберіть сертифікат',
    nameLabel: 'Ваше ім’я',
    namePlaceholder: 'Як до вас звертатися',
    contactLabel: 'Телефон або месенджер',
    contactPlaceholder: '+380… / Telegram / Viber',
    recipientLabel: 'Ім’я отримувача',
    recipientPlaceholder: 'Кому готуємо подарунок',
    amountLabel: 'Бажаний номінал або побажання',
    amountPlaceholder: 'Наприклад, на дві ночі або суму узгодимо з менеджером',
    greetingLabel: 'Персональне привітання',
    greetingPlaceholder: 'Напишіть текст, який хочете додати до електронного сертифіката',
    submit: 'Надіслати запит',
    sending: 'Надсилаємо…',
    successTitle: 'Запит на сертифікат надіслано',
    successText: 'Менеджер зв’яжеться з вами, щоб узгодити деталі та підготувати електронний сертифікат.',
    error: 'Не вдалося надіслати запит. Спробуйте ще раз або зателефонуйте нам.',
    privacy: 'Надсилаючи запит, ви погоджуєтесь на зв’язок із менеджером щодо оформлення сертифіката.',
    types: { stay: 'Відпочинок у шале', romantic: 'Романтичний вікенд', family: 'Сімейний відпочинок', restaurant: 'Ресторан GREEN LAND' },
  },
  en: {
    eyebrow: 'Give the gift of a Carpathian escape',
    title: 'GREEN LAND Gift Certificates',
    intro: 'A gift that becomes a memory: a chalet stay, a romantic weekend, a family getaway or a meal at our restaurant.',
    cards: [
      { id: 'stay', title: 'Chalet stay', text: 'A certificate for a stay at GREEN LAND.', icon: 'bed' },
      { id: 'romantic', title: 'Romantic weekend', text: 'Time together in the Carpathian mountains.', icon: 'heart' },
      { id: 'family', title: 'Family getaway', text: 'Meaningful moments for the whole family.', icon: 'family' },
      { id: 'restaurant', title: 'GREEN LAND Restaurant', text: 'A delicious experience with Carpathian cuisine.', icon: 'food' },
    ],
    formTitle: 'Request a gift certificate',
    formText: 'Leave your contact details and wishes. Our manager will confirm the value, payment and prepare an electronic certificate with your personal greeting.',
    typeLabel: 'Choose a certificate',
    nameLabel: 'Your name',
    namePlaceholder: 'How should we address you?',
    contactLabel: 'Phone or messenger',
    contactPlaceholder: '+380… / Telegram / Viber',
    recipientLabel: 'Recipient’s name',
    recipientPlaceholder: 'Who is the gift for?',
    amountLabel: 'Preferred value or wishes',
    amountPlaceholder: 'For example, two nights or discuss the value with the manager',
    greetingLabel: 'Personal greeting',
    greetingPlaceholder: 'Write the message to include with the electronic certificate',
    submit: 'Send request',
    sending: 'Sending…',
    successTitle: 'Your certificate request has been sent',
    successText: 'Our manager will contact you to confirm the details and prepare the electronic certificate.',
    error: 'Could not send the request. Please try again or call us.',
    privacy: 'By sending this request, you agree to be contacted about your certificate.',
    types: { stay: 'Chalet stay', romantic: 'Romantic weekend', family: 'Family getaway', restaurant: 'GREEN LAND Restaurant' },
  },
  ro: {
    eyebrow: 'Dăruiți o vacanță în Carpați',
    title: 'Certificate cadou GREEN LAND',
    intro: 'Un cadou care devine amintire: cazare la chalet, un weekend romantic, o vacanță în familie sau o masă la restaurantul nostru.',
    cards: [
      { id: 'stay', title: 'Cazare la chalet', text: 'Certificat pentru sejur la GREEN LAND.', icon: 'bed' },
      { id: 'romantic', title: 'Weekend romantic', text: 'Timp în doi în mijlocul naturii carpatice.', icon: 'heart' },
      { id: 'family', title: 'Vacanță în familie', text: 'Momente frumoase pentru întreaga familie.', icon: 'family' },
      { id: 'restaurant', title: 'Restaurantul GREEN LAND', text: 'O experiență culinară cu gusturi carpatice.', icon: 'food' },
    ],
    formTitle: 'Solicitați un certificat',
    formText: 'Lăsați datele de contact și dorințele. Managerul va confirma valoarea, plata și va pregăti certificatul electronic cu mesaj personal.',
    typeLabel: 'Alegeți certificatul',
    nameLabel: 'Numele dvs.',
    namePlaceholder: 'Cum să vă adresăm?',
    contactLabel: 'Telefon sau messenger',
    contactPlaceholder: '+380… / Telegram / Viber',
    recipientLabel: 'Numele destinatarului',
    recipientPlaceholder: 'Pentru cine este cadoul?',
    amountLabel: 'Valoarea dorită sau preferințe',
    amountPlaceholder: 'De exemplu, două nopți sau valoarea se stabilește cu managerul',
    greetingLabel: 'Mesaj personal',
    greetingPlaceholder: 'Scrieți mesajul pentru certificatul electronic',
    submit: 'Trimiteți solicitarea',
    sending: 'Se trimite…',
    successTitle: 'Solicitarea a fost trimisă',
    successText: 'Managerul vă va contacta pentru detalii și pregătirea certificatului electronic.',
    error: 'Solicitarea nu a putut fi trimisă. Încercați din nou sau sunați-ne.',
    privacy: 'Prin trimiterea solicitării, sunteți de acord să fiți contactat pentru certificat.',
    types: { stay: 'Cazare la chalet', romantic: 'Weekend romantic', family: 'Vacanță în familie', restaurant: 'Restaurantul GREEN LAND' },
  },
  md: {
    eyebrow: 'Dăruiți o vacanță în Carpați',
    title: 'Certificate cadou GREEN LAND',
    intro: 'Un cadou care devine amintire: cazare la chalet, un weekend romantic, o vacanță în familie sau o masă la restaurantul nostru.',
    cards: [
      { id: 'stay', title: 'Cazare la chalet', text: 'Certificat pentru sejur la GREEN LAND.', icon: 'bed' },
      { id: 'romantic', title: 'Weekend romantic', text: 'Timp în doi în mijlocul naturii carpatice.', icon: 'heart' },
      { id: 'family', title: 'Vacanță în familie', text: 'Momente frumoase pentru întreaga familie.', icon: 'family' },
      { id: 'restaurant', title: 'Restaurantul GREEN LAND', text: 'O experiență culinară cu gusturi carpatice.', icon: 'food' },
    ],
    formTitle: 'Solicitați un certificat',
    formText: 'Lăsați datele de contact și dorințele. Managerul va confirma valoarea, plata și va pregăti certificatul electronic cu mesaj personal.',
    typeLabel: 'Alegeți certificatul',
    nameLabel: 'Numele dvs.',
    namePlaceholder: 'Cum să vă adresăm?',
    contactLabel: 'Telefon sau messenger',
    contactPlaceholder: '+380… / Telegram / Viber',
    recipientLabel: 'Numele destinatarului',
    recipientPlaceholder: 'Pentru cine este cadoul?',
    amountLabel: 'Valoarea dorită sau preferințe',
    amountPlaceholder: 'De exemplu, două nopți sau valoarea se stabilește cu managerul',
    greetingLabel: 'Mesaj personal',
    greetingPlaceholder: 'Scrieți mesajul pentru certificatul electronic',
    submit: 'Trimiteți solicitarea',
    sending: 'Se trimite…',
    successTitle: 'Solicitarea a fost trimisă',
    successText: 'Managerul vă va contacta pentru detalii și pregătirea certificatului electronic.',
    error: 'Solicitarea nu a putut fi trimisă. Încercați din nou sau sunați-ne.',
    privacy: 'Prin trimiterea solicitării, sunteți de acord să fiți contactat pentru certificat.',
    types: { stay: 'Cazare la chalet', romantic: 'Weekend romantic', family: 'Vacanță în familie', restaurant: 'Restaurantul GREEN LAND' },
  },
  pl: {
    eyebrow: 'Podaruj wypoczynek w Karpatach',
    title: 'Vouchery prezentowe GREEN LAND',
    intro: 'Prezent, który zamienia się we wspomnienia: pobyt w chalet, romantyczny weekend, rodzinny wypoczynek lub posiłek w naszej restauracji.',
    cards: [
      { id: 'stay', title: 'Pobyt w chalet', text: 'Voucher na pobyt w GREEN LAND.', icon: 'bed' },
      { id: 'romantic', title: 'Romantyczny weekend', text: 'Czas we dwoje wśród karpackiej przyrody.', icon: 'heart' },
      { id: 'family', title: 'Rodzinny wypoczynek', text: 'Wspólne chwile dla całej rodziny.', icon: 'family' },
      { id: 'restaurant', title: 'Restauracja GREEN LAND', text: 'Kulinarna przygoda z kuchnią karpacką.', icon: 'food' },
    ],
    formTitle: 'Zamów voucher',
    formText: 'Zostaw dane kontaktowe i życzenia. Manager potwierdzi wartość, płatność i przygotuje elektroniczny voucher z osobistą dedykacją.',
    typeLabel: 'Wybierz voucher',
    nameLabel: 'Twoje imię',
    namePlaceholder: 'Jak mamy się do Ciebie zwracać?',
    contactLabel: 'Telefon lub komunikator',
    contactPlaceholder: '+380… / Telegram / Viber',
    recipientLabel: 'Imię obdarowanej osoby',
    recipientPlaceholder: 'Dla kogo jest prezent?',
    amountLabel: 'Preferowana wartość lub życzenia',
    amountPlaceholder: 'Np. dwie noce lub wartość do uzgodnienia z managerem',
    greetingLabel: 'Osobista dedykacja',
    greetingPlaceholder: 'Wpisz tekst do elektronicznego vouchera',
    submit: 'Wyślij zapytanie',
    sending: 'Wysyłanie…',
    successTitle: 'Zapytanie o voucher zostało wysłane',
    successText: 'Manager skontaktuje się z Tobą, aby uzgodnić szczegóły i przygotować voucher elektroniczny.',
    error: 'Nie udało się wysłać zapytania. Spróbuj ponownie lub zadzwoń do nas.',
    privacy: 'Wysyłając zapytanie, zgadzasz się na kontakt w sprawie vouchera.',
    types: { stay: 'Pobyt w chalet', romantic: 'Romantyczny weekend', family: 'Rodzinny wypoczynek', restaurant: 'Restauracja GREEN LAND' },
  },
} as const

const icons = { bed: BedDouble, heart: Heart, family: Users, food: Utensils } as const
type CertificateType = 'stay' | 'romantic' | 'family' | 'restaurant'

export function GiftCertificates() {
  const { locale } = useLanguage()
  const t = copy[locale]
  const [certificateType, setCertificateType] = useState<CertificateType>('stay')
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [recipientName, setRecipientName] = useState('')
  const [amount, setAmount] = useState('')
  const [greeting, setGreeting] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    const website = new FormData(event.currentTarget).get('website')
    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requestType: 'gift_certificate',
          name: name.trim(),
          contact: contact.trim(),
          format: 'gift_certificate',
          formatLabel: t.types[certificateType],
          certificateType: t.types[certificateType],
          recipientName: recipientName.trim(),
          amount: amount.trim(),
          greeting: greeting.trim(),
          locale,
          website: typeof website === 'string' ? website : '',
        }),
      })
      if (!response.ok) {
        setError(t.error)
        return
      }
      setSubmitted(true)
    } catch {
      setError(t.error)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="gift-certificates" className="bg-[#f4f1e9] py-24 text-[#29372d] md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#647b58]">{t.eyebrow}</p>
          <h2 className="font-serif text-4xl font-medium leading-tight md:text-5xl">{t.title}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[#647066]">{t.intro}</p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.cards.map((card) => {
            const Icon = icons[card.icon]
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => setCertificateType(card.id as CertificateType)}
                aria-pressed={certificateType === card.id}
                className={`rounded-2xl border p-6 text-left transition-all ${certificateType === card.id ? 'border-[#506b4d] bg-white shadow-md ring-1 ring-[#506b4d]/20' : 'border-[#29372d]/10 bg-white/65 hover:bg-white'}`}
              >
                <span className="relative flex h-28 flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br from-[#26382b] via-[#506b4d] to-[#a58c65] p-4 text-white shadow-inner">
                  <span className="pointer-events-none absolute inset-2 rounded-lg border border-white/35" aria-hidden="true" />
                  <span className="relative flex items-center justify-between text-[9px] font-semibold tracking-[0.22em] text-white/85">
                    <span>GREEN LAND</span>
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="relative font-serif text-lg leading-tight">Gift certificate</span>
                  <span className="relative text-[8px] uppercase tracking-[0.2em] text-white/75">Carpathian moments</span>
                </span>
                <h3 className="mt-4 font-semibold">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#647066]">{card.text}</p>
              </button>
            )
          })}
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-8 rounded-3xl border border-[#29372d]/10 bg-white p-6 shadow-sm md:grid-cols-2 md:p-9">
          <div className="flex flex-col justify-center">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-[#e9eee5] text-[#506b4d]">
              <Gift className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-5 font-serif text-3xl font-medium">{t.formTitle}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#647066]">{t.formText}</p>
          </div>

          {submitted ? (
            <div className="flex flex-col justify-center rounded-2xl bg-[#edf2e9] p-6" role="status">
              <span className="flex size-10 items-center justify-center rounded-full bg-[#506b4d] text-white">
                <Check className="size-5" aria-hidden="true" />
              </span>
              <h4 className="mt-4 font-serif text-2xl">{t.successTitle}</h4>
              <p className="mt-2 text-sm leading-relaxed text-[#647066]">{t.successText}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div aria-hidden="true" className="pointer-events-none absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
                <label htmlFor="gift-website">Website</label>
                <input id="gift-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <label className="block text-xs font-medium uppercase tracking-wider text-[#29372d]">
                {t.typeLabel}
                <select value={certificateType} onChange={(e) => setCertificateType(e.target.value as CertificateType)} className="mt-1.5 w-full rounded-xl border border-[#29372d]/15 bg-white px-4 py-3 text-sm normal-case">
                  {(Object.keys(t.types) as CertificateType[]).map((id) => <option key={id} value={id}>{t.types[id]}</option>)}
                </select>
              </label>
              <label className="block text-xs font-medium uppercase tracking-wider text-[#29372d]">
                {t.nameLabel}
                <input required maxLength={120} value={name} onChange={(e) => setName(e.target.value)} placeholder={t.namePlaceholder} className="mt-1.5 w-full rounded-xl border border-[#29372d]/15 bg-white px-4 py-3 text-sm normal-case" />
              </label>
              <label className="block text-xs font-medium uppercase tracking-wider text-[#29372d]">
                {t.contactLabel}
                <input required maxLength={120} value={contact} onChange={(e) => setContact(e.target.value)} placeholder={t.contactPlaceholder} className="mt-1.5 w-full rounded-xl border border-[#29372d]/15 bg-white px-4 py-3 text-sm normal-case" />
              </label>
              <label className="block text-xs font-medium uppercase tracking-wider text-[#29372d]">
                {t.recipientLabel}
                <input required maxLength={120} value={recipientName} onChange={(e) => setRecipientName(e.target.value)} placeholder={t.recipientPlaceholder} className="mt-1.5 w-full rounded-xl border border-[#29372d]/15 bg-white px-4 py-3 text-sm normal-case" />
              </label>
              <label className="block text-xs font-medium uppercase tracking-wider text-[#29372d]">
                {t.amountLabel}
                <input maxLength={100} value={amount} onChange={(e) => setAmount(e.target.value)} placeholder={t.amountPlaceholder} className="mt-1.5 w-full rounded-xl border border-[#29372d]/15 bg-white px-4 py-3 text-sm normal-case" />
              </label>
              <label className="block text-xs font-medium uppercase tracking-wider text-[#29372d]">
                {t.greetingLabel}
                <textarea maxLength={600} rows={3} value={greeting} onChange={(e) => setGreeting(e.target.value)} placeholder={t.greetingPlaceholder} className="mt-1.5 w-full resize-y rounded-xl border border-[#29372d]/15 bg-white px-4 py-3 text-sm normal-case" />
              </label>
              {error ? <p className="text-sm font-medium text-red-700" role="alert">{error}</p> : null}
              <button type="submit" disabled={submitting} className="flex w-full items-center justify-center gap-2 rounded-full bg-[#354a39] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#26382b] disabled:opacity-60">
                <Send className="size-4" aria-hidden="true" />
                {submitting ? t.sending : t.submit}
              </button>
              <p className="text-xs leading-relaxed text-[#647066]">{t.privacy}</p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
