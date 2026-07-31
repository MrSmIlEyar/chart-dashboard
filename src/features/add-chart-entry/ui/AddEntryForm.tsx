import type { ReactElement } from 'react'
import { useForm } from 'react-hook-form'
import styled from 'styled-components'

import {
  createChartEntry,
  PARAMETER_KEYS,
  PARAMETER_LABELS,
  PARAMETER_MAX,
  PARAMETER_MIN,
  selectAddEntry,
  useChartStore,
} from '@/entities/chart-entry'
import { useErrorService } from '@/shared/lib/error-service'
import { Button, Field, PanelHint } from '@/shared/ui'

import type { ChartFormValues } from '../model/types'
import { parameterRules } from '../model/validation'

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(4)};
`

export function AddEntryForm(): ReactElement {
  const addEntry = useChartStore(selectAddEntry)
  const { handleError } = useErrorService()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ChartFormValues>({ mode: 'onSubmit', reValidateMode: 'onChange' })

  const onSubmit = (values: ChartFormValues): void => {
    try {
      addEntry(createChartEntry(values))
      reset()
    } catch (cause: unknown) {
      handleError(
        cause instanceof Error ? cause.message : 'Не удалось добавить данные',
      )
    }
  }

  return (
    <Form onSubmit={(event) => void handleSubmit(onSubmit)(event)} noValidate>
      {PARAMETER_KEYS.map((key) => (
        <Field
          key={key}
          label={PARAMETER_LABELS[key]}
          type="number"
          step="any"
          inputMode="decimal"
          placeholder={`от ${PARAMETER_MIN} до ${PARAMETER_MAX}`}
          error={errors[key]?.message}
          {...register(key, parameterRules)}
        />
      ))}

      <Button type="submit" $fullWidth disabled={isSubmitting}>
        Добавить данные
      </Button>

      <PanelHint>
        Каждая запись становится новой точкой на графике по всем трём параметрам.
      </PanelHint>
    </Form>
  )
}
