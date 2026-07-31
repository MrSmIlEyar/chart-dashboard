import type { ReactElement } from 'react'
import styled from 'styled-components'

import { selectData, useChartStore } from '@/entities/chart-entry'
import { ClearDataButton, EntryList } from '@/features/manage-chart-data'
import {
  ChartTypeSwitch,
  selectChartType,
  useChartTypeStore,
} from '@/features/select-chart-type'
import { Panel, PanelTitle } from '@/shared/ui'

import { DataChart } from './DataChart'

const Header = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing(3)};
`

const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(2)};
`

const ChartArea = styled.div`
  min-height: 380px;
`

const Divider = styled.hr`
  margin: 0;
  border: none;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`

const Count = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
`

export function ChartPanel(): ReactElement {
  const data = useChartStore(selectData)
  const chartType = useChartTypeStore(selectChartType)

  return (
    <Panel>
      <Header>
        <PanelTitle>Визуализация</PanelTitle>
        <Toolbar>
          <ChartTypeSwitch />
          <ClearDataButton />
        </Toolbar>
      </Header>

      <ChartArea>
        <DataChart data={data} chartType={chartType} />
      </ChartArea>

      <Divider />

      <Header>
        <PanelTitle>Записи</PanelTitle>
        <Count>Всего: {data.length}</Count>
      </Header>
      <EntryList />
    </Panel>
  )
}
