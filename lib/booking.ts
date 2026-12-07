'use client'

import { useSyncExternalStore } from 'react'

export type BookingFormatId =
  | 'apartments-1-2'
  | 'rooms-1-4'
  | 'mansard-5-6'
  | 'apartments-3'
  | 'retreat'

interface BookingModalState {
  isOpen: boolean
  presetFormat: BookingFormatId
  prefill: { dates?: string; guests?: string } | null
}

interface BookingStore {
  state: BookingModalState
  listeners: Set<() => void>
}

const STORE_SYMBOL = Symbol.for('greenland.booking.modal.v1')
const SERVER_SNAPSHOT: BookingModalState = {
  isOpen: false,
  presetFormat: 'apartments-1-2',
  prefill: null,
}

function getStore(): BookingStore {
  const g = globalThis as typeof globalThis & { [STORE_SYMBOL]?: BookingStore }
  if (!g[STORE_SYMBOL]) {
    g[STORE_SYMBOL] = {
      state: {
        isOpen: false,
        presetFormat: 'apartments-1-2',
        prefill: null,
      },
      listeners: new Set(),
    }
  }
  return g[STORE_SYMBOL]
}

function subscribe(listener: () => void) {
  const store = getStore()
  store.listeners.add(listener)
  return () => {
    store.listeners.delete(listener)
  }
}

function getSnapshot(): BookingModalState {
  return getStore().state
}

function getServerSnapshot(): BookingModalState {
  return SERVER_SNAPSHOT
}

export function openBookingModal(presetFormat?: BookingFormatId, prefill?: { dates?: string; guests?: string }) {
  const store = getStore()
  store.state = {
    isOpen: true,
    presetFormat: presetFormat ?? store.state.presetFormat,
    prefill: prefill ?? null,
  }
  store.listeners.forEach((listener) => listener())
}

export function closeBookingModal() {
  const store = getStore()
  if (!store.state.isOpen) return
  store.state = {
    ...store.state,
    isOpen: false,
  }
  store.listeners.forEach((listener) => listener())
}

export function useBookingModal(): BookingModalState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
