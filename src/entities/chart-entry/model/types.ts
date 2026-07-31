/** Значения, которые вводит пользователь — через форму или строку CSV. */
export interface ChartEntryInput {
  parameter1: number
  parameter2: number
  parameter3: number
}

/** Одна сохранённая точка данных. */
export interface ChartEntry extends ChartEntryInput {
  id: string
  createdAt: number
}

/** Ключи трёх числовых параметров — по ним строятся серии графика. */
export const PARAMETER_KEYS = [
  'parameter1',
  'parameter2',
  'parameter3',
] as const satisfies readonly (keyof ChartEntryInput)[]

export type ParameterKey = (typeof PARAMETER_KEYS)[number]

export const PARAMETER_LABELS: Record<ParameterKey, string> = {
  parameter1: 'Параметр 1',
  parameter2: 'Параметр 2',
  parameter3: 'Параметр 3',
}

/** Границы валидации, общие для формы и импорта CSV. */
export const PARAMETER_MIN = -1000
export const PARAMETER_MAX = 1000
