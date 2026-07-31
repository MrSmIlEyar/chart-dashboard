// Объявлен через `type`, чтобы совпадать с формой из тестового задания.
// eslint-disable-next-line @typescript-eslint/consistent-type-definitions
export type ParsedCSVRow = {
  parameter1: number
  parameter2: number
  parameter3: number
}

export interface CSVParseIssue {
  /** Номер строки в исходном файле, начиная с 1. */
  line: number
  message: string
}

export interface CSVParseResult {
  rows: ParsedCSVRow[]
  issues: CSVParseIssue[]
}
