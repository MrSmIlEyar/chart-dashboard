import type { RegisterOptions } from 'react-hook-form'

import { PARAMETER_MAX, PARAMETER_MIN } from '@/entities/chart-entry'

import type { ChartFormValues } from './types'

/**
 * Общие правила для всех трёх числовых полей: обязательность, только числа
 * и диапазон [PARAMETER_MIN, PARAMETER_MAX].
 */
export const parameterRules: RegisterOptions<ChartFormValues> = {
  required: 'Поле обязательно для заполнения',
  valueAsNumber: true,
  validate: (value: unknown): string | true => {
    if (typeof value !== 'number' || Number.isNaN(value)) {
      return 'Допустимы только числовые значения'
    }

    if (!Number.isFinite(value)) {
      return 'Значение должно быть конечным числом'
    }

    if (value < PARAMETER_MIN || value > PARAMETER_MAX) {
      return `Допустимый диапазон: от ${PARAMETER_MIN} до ${PARAMETER_MAX}`
    }

    return true
  },
}
