import {
  PARAMETER_KEYS,
  PARAMETER_MAX,
  PARAMETER_MIN,
} from '@/entities/chart-entry'

import type { CSVParseIssue, CSVParseResult, ParsedCSVRow } from '../model/types'

const EXPECTED_COLUMNS = PARAMETER_KEYS.length

/** Заголовок, который распознаёт импортёр; в файле он необязателен. */
export const CSV_HEADER = PARAMETER_KEYS.join(',')

export const CSV_TEMPLATE = [CSV_HEADER, '10,20,30', '-5,42.5,17'].join('\n')

const BOM = '\u{FEFF}'

function stripBom(text: string): string {
  return text.startsWith(BOM) ? text.slice(1) : text
}

function detectDelimiter(line: string): string {
  if (line.includes(';')) {
    return ';'
  }

  if (line.includes('\t')) {
    return '\t'
  }

  return ','
}

function isHeaderLine(cells: readonly string[]): boolean {
  return cells.some((cell) => Number.isNaN(Number(cell.replace(',', '.'))))
}

function parseCell(raw: string): number {
  // Допускаем запятую как десятичный разделитель, если она не разделитель колонок.
  return Number(raw.trim().replace(',', '.'))
}

/**
 * Разбирает CSV-текст в строго типизированные строки. Некорректные строки
 * попадают в issues, а не бросают исключение, — частично валидный файл
 * всё равно импортируется.
 */
export function parseCSV(text: string): CSVParseResult {
  const rows: ParsedCSVRow[] = []
  const issues: CSVParseIssue[] = []

  const lines = stripBom(text)
    .split(/\r\n|\n|\r/)
    .map((line, index) => ({ line: index + 1, value: line.trim() }))
    .filter((entry) => entry.value !== '')

  if (lines.length === 0) {
    return { rows, issues: [{ line: 1, message: 'Файл пуст' }] }
  }

  const [first] = lines
  const delimiter = detectDelimiter(first?.value ?? '')

  lines.forEach(({ line, value }, index) => {
    const cells = value.split(delimiter).map((cell) => cell.trim())

    if (index === 0 && isHeaderLine(cells)) {
      return
    }

    if (cells.length !== EXPECTED_COLUMNS) {
      issues.push({
        line,
        message: `ожидалось ${EXPECTED_COLUMNS} значения, получено ${cells.length}`,
      })
      return
    }

    const numbers = cells.map(parseCell)

    if (numbers.some((n) => !Number.isFinite(n))) {
      issues.push({ line, message: 'все значения должны быть числами' })
      return
    }

    if (numbers.some((n) => n < PARAMETER_MIN || n > PARAMETER_MAX)) {
      issues.push({
        line,
        message: `значения вне диапазона ${PARAMETER_MIN}…${PARAMETER_MAX}`,
      })
      return
    }

    const [parameter1, parameter2, parameter3] = numbers as [
      number,
      number,
      number,
    ]

    rows.push({ parameter1, parameter2, parameter3 })
  })

  return { rows, issues }
}
