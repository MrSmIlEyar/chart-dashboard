import { useId, useRef, useState, type ChangeEvent, type ReactElement } from 'react'
import styled from 'styled-components'

import {
  createChartEntry,
  selectAddEntries,
  useChartStore,
} from '@/entities/chart-entry'
import { useErrorService } from '@/shared/lib/error-service'
import { Button, PanelHint } from '@/shared/ui'

import { CSV_HEADER, CSV_TEMPLATE, parseCSV } from '../lib/parse-csv'

const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing(2)};
`

const HiddenInput = styled.input`
  display: none;
`

const Status = styled.p`
  margin: 0;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.success};
`

const Sample = styled.code`
  display: block;
  padding: ${({ theme }) => theme.spacing(2)} ${({ theme }) => theme.spacing(3)};
  font-size: 12px;
  background: ${({ theme }) => theme.colors.surfaceMuted};
  border-radius: ${({ theme }) => theme.radii.sm};
  color: ${({ theme }) => theme.colors.textMuted};
`

export function CsvImport(): ReactElement {
  const inputId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const addEntries = useChartStore(selectAddEntries)
  const { handleError } = useErrorService()
  const [status, setStatus] = useState<string | null>(null)

  const handleFile = async (event: ChangeEvent<HTMLInputElement>): Promise<void> => {
    const file = event.target.files?.[0]
    event.target.value = ''

    if (file === undefined) {
      return
    }

    setStatus(null)

    try {
      const text = await file.text()
      const { rows, issues } = parseCSV(text)

      if (rows.length > 0) {
        addEntries(rows.map(createChartEntry))
        setStatus(`Импортировано записей: ${rows.length}`)
      }

      if (issues.length > 0) {
        const preview = issues
          .slice(0, 3)
          .map((issue) => `строка ${issue.line}: ${issue.message}`)
          .join('; ')
        const tail = issues.length > 3 ? ` и ещё ${issues.length - 3}` : ''
        handleError(`Пропущены некорректные строки — ${preview}${tail}`)
      } else if (rows.length === 0) {
        handleError('В файле не найдено ни одной корректной строки')
      }
    } catch (cause: unknown) {
      handleError(
        cause instanceof Error
          ? `Не удалось прочитать файл: ${cause.message}`
          : 'Не удалось прочитать файл',
      )
    }
  }

  const downloadTemplate = (): void => {
    const blob = new Blob([CSV_TEMPLATE], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'chart-data-template.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <>
      <Row>
        <Button
          type="button"
          $variant="secondary"
          onClick={() => inputRef.current?.click()}
        >
          Загрузить CSV
        </Button>
        <Button type="button" $variant="ghost" $size="sm" onClick={downloadTemplate}>
          Скачать шаблон
        </Button>
      </Row>

      <HiddenInput
        id={inputId}
        ref={inputRef}
        type="file"
        accept=".csv,text/csv"
        onChange={(event) => void handleFile(event)}
      />

      {status !== null ? <Status>{status}</Status> : null}

      <PanelHint>
        Формат: три числовые колонки, заголовок необязателен.
        <Sample>{CSV_HEADER}</Sample>
      </PanelHint>
    </>
  )
}
