import { create } from 'zustand'

import type { SegmentedOption } from '@/shared/ui'

/** Типы графика, между которыми переключается пользователь. */
export type ChartType = 'line' | 'bar' | 'area'

export const CHART_TYPE_OPTIONS: readonly SegmentedOption<ChartType>[] = [
  { value: 'line', label: 'Линейный' },
  { value: 'bar', label: 'Столбчатый' },
  { value: 'area', label: 'Областной' },
]

export interface ChartTypeState {
  chartType: ChartType
  setChartType: (chartType: ChartType) => void
}

export const useChartTypeStore = create<ChartTypeState>()((set) => ({
  chartType: 'line',
  setChartType: (chartType) => {
    set({ chartType })
  },
}))

export const selectChartType = (state: ChartTypeState): ChartType => state.chartType
export const selectSetChartType = (
  state: ChartTypeState,
): ChartTypeState['setChartType'] => state.setChartType
