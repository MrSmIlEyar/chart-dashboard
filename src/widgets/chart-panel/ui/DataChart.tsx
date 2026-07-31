import type { ApexOptions } from 'apexcharts'
import { useMemo, type ReactElement } from 'react'
import ReactApexChart from 'react-apexcharts'
import { useTheme } from 'styled-components'

import {
  PARAMETER_KEYS,
  PARAMETER_LABELS,
  type ChartEntry,
} from '@/entities/chart-entry'
import type { ChartType } from '@/features/select-chart-type'

export interface DataChartProps {
  data: readonly ChartEntry[]
  chartType: ChartType
}

interface ChartSeries {
  name: string
  data: number[]
}

export function DataChart({ data, chartType }: DataChartProps): ReactElement {
  const theme = useTheme()

  const series = useMemo<ChartSeries[]>(
    () =>
      PARAMETER_KEYS.map((key) => ({
        name: PARAMETER_LABELS[key],
        data: data.map((entry) => entry[key]),
      })),
    [data],
  )

  const options = useMemo<ApexOptions>(
    () => ({
      chart: {
        type: chartType,
        background: 'transparent',
        toolbar: { show: false },
        zoom: { enabled: false },
        animations: { enabled: true },
        fontFamily: theme.fonts.base,
      },
      theme: { mode: theme.name },
      colors: [...theme.colors.series],
      stroke: {
        curve: 'smooth',
        width: chartType === 'bar' ? 0 : 3,
      },
      fill: {
        opacity: chartType === 'area' ? 0.25 : 1,
      },
      dataLabels: { enabled: false },
      grid: {
        borderColor: theme.colors.border,
        strokeDashArray: 4,
      },
      xaxis: {
        categories: data.map((_, index) => `#${index + 1}`),
        axisBorder: { color: theme.colors.border },
        axisTicks: { color: theme.colors.border },
        labels: { style: { colors: theme.colors.textMuted } },
      },
      yaxis: {
        labels: { style: { colors: theme.colors.textMuted } },
      },
      legend: {
        position: 'top',
        horizontalAlign: 'left',
        labels: { colors: theme.colors.text },
        markers: { size: 6 },
      },
      tooltip: { theme: theme.name },
      plotOptions: {
        bar: { borderRadius: 4, columnWidth: '60%' },
      },
      noData: {
        text: 'Добавьте данные, чтобы увидеть график',
        style: { color: theme.colors.textMuted, fontSize: '14px' },
      },
    }),
    [chartType, data, theme],
  )

  return (
    <ReactApexChart
      key={chartType}
      type={chartType}
      series={series}
      options={options}
      height={380}
    />
  )
}
