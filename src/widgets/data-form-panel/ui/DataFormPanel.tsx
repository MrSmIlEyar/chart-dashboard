import type { ReactElement } from 'react'
import styled from 'styled-components'

import { AddEntryForm } from '@/features/add-chart-entry'
import { CsvImport } from '@/features/import-csv'
import { Panel, PanelTitle } from '@/shared/ui'

const Divider = styled.hr`
  margin: 0;
  border: none;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`

export function DataFormPanel(): ReactElement {
  return (
    <Panel>
      <PanelTitle>Ввод данных</PanelTitle>
      <AddEntryForm />

      <Divider />

      <PanelTitle>Импорт из CSV</PanelTitle>
      <CsvImport />
    </Panel>
  )
}
