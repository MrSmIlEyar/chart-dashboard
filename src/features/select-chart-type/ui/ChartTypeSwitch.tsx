import type { ReactElement } from 'react'

import { SegmentedControl } from '@/shared/ui'

import {
  CHART_TYPE_OPTIONS,
  selectChartType,
  selectSetChartType,
  useChartTypeStore,
} from '../model/store'

export function ChartTypeSwitch(): ReactElement {
  const chartType = useChartTypeStore(selectChartType)
  const setChartType = useChartTypeStore(selectSetChartType)

  return (
    <SegmentedControl
      label="Тип графика"
      options={CHART_TYPE_OPTIONS}
      value={chartType}
      onChange={setChartType}
    />
  )
}
