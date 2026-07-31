import type { ChartState } from './store'
import type { ChartEntry } from './types'

export const selectData = (state: ChartState): ChartEntry[] => state.data
export const selectError = (state: ChartState): string | null => state.error
export const selectEntryCount = (state: ChartState): number => state.data.length

export const selectAddEntry = (state: ChartState): ChartState['addEntry'] =>
  state.addEntry
export const selectAddEntries = (state: ChartState): ChartState['addEntries'] =>
  state.addEntries
export const selectRemoveEntry = (state: ChartState): ChartState['removeEntry'] =>
  state.removeEntry
export const selectClearData = (state: ChartState): ChartState['clearData'] =>
  state.clearData
export const selectSetError = (state: ChartState): ChartState['setError'] =>
  state.setError
export const selectClearError = (state: ChartState): ChartState['clearError'] =>
  state.clearError
