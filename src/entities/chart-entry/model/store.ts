import { create } from 'zustand'

import { createId } from '@/shared/lib/uid'

import type { ChartEntry, ChartEntryInput } from './types'

export interface ChartState {
  data: ChartEntry[]
  error: string | null
  addEntry: (entry: ChartEntry) => void
  addEntries: (entries: readonly ChartEntry[]) => void
  removeEntry: (id: string) => void
  clearData: () => void
  setError: (message: string) => void
  clearError: () => void
}

/** Превращает пользовательский ввод в полноценную запись стора. */
export function createChartEntry(input: ChartEntryInput): ChartEntry {
  return {
    id: createId(),
    createdAt: Date.now(),
    parameter1: input.parameter1,
    parameter2: input.parameter2,
    parameter3: input.parameter3,
  }
}

export const useChartStore = create<ChartState>()((set) => ({
  data: [],
  error: null,
  addEntry: (entry) => {
    set((state) => ({ data: [...state.data, entry] }))
  },
  addEntries: (entries) => {
    set((state) => ({ data: [...state.data, ...entries] }))
  },
  removeEntry: (id) => {
    set((state) => ({ data: state.data.filter((entry) => entry.id !== id) }))
  },
  clearData: () => {
    set({ data: [] })
  },
  setError: (message) => {
    set({ error: message })
  },
  clearError: () => {
    set({ error: null })
  },
}))
