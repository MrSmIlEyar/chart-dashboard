import type { ReactElement } from 'react'
import styled from 'styled-components'

import {
  PARAMETER_KEYS,
  PARAMETER_LABELS,
  selectData,
  selectRemoveEntry,
  useChartStore,
} from '@/entities/chart-entry'
import { Button, PanelHint } from '@/shared/ui'

const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(1.5)};
  margin: 0;
  padding: 0;
  max-height: 220px;
  overflow-y: auto;
  list-style: none;
`

const Item = styled.li`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(3)};
  padding: ${({ theme }) => theme.spacing(2)} ${({ theme }) => theme.spacing(3)};
  background: ${({ theme }) => theme.colors.surfaceMuted};
  border-radius: ${({ theme }) => theme.radii.sm};
`

const Index = styled.span`
  flex-shrink: 0;
  min-width: 28px;
  font-size: 12px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textMuted};
`

const Values = styled.span`
  display: flex;
  flex: 1;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing(3)};
  font-size: 13px;
  color: ${({ theme }) => theme.colors.text};
`

const Value = styled.span<{ $index: number }>`
  &::before {
    content: '';
    display: inline-block;
    width: 8px;
    height: 8px;
    margin-right: 6px;
    border-radius: 50%;
    background: ${({ theme, $index }) =>
      theme.colors.series[$index % theme.colors.series.length]};
  }
`

export function EntryList(): ReactElement {
  const data = useChartStore(selectData)
  const removeEntry = useChartStore(selectRemoveEntry)

  if (data.length === 0) {
    return <PanelHint>Пока нет ни одной записи.</PanelHint>
  }

  return (
    <List>
      {data.map((entry, index) => (
        <Item key={entry.id}>
          <Index>#{index + 1}</Index>
          <Values>
            {PARAMETER_KEYS.map((key, keyIndex) => (
              <Value
                key={key}
                $index={keyIndex}
                title={PARAMETER_LABELS[key]}
              >
                {entry[key]}
              </Value>
            ))}
          </Values>
          <Button
            type="button"
            $variant="danger"
            $size="sm"
            aria-label={`Удалить запись #${index + 1}`}
            onClick={() => {
              removeEntry(entry.id)
            }}
          >
            Удалить
          </Button>
        </Item>
      ))}
    </List>
  )
}
