// Administrators can enable or disable each optional service here.
// Disabled services are hidden from the booking form and rejected by the API.
export const bookingAdditionalServices = [
  { id: 'transfer', label: 'Трансфер', enabled: true },
  { id: 'early_checkin', label: 'Ранній заїзд', enabled: true },
  { id: 'late_checkout', label: 'Пізній виїзд', enabled: true },
  { id: 'room_decoration', label: 'Прикрашання номера', enabled: true },
  { id: 'welcome_dinner', label: 'Вечеря до приїзду', enabled: true },
  { id: 'special_menu', label: 'Спеціальне меню', enabled: true },
] as const

export type AdditionalServiceId = (typeof bookingAdditionalServices)[number]['id']
