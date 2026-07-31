import type { ReactElement } from 'react'

import {
  selectClearData,
  selectEntryCount,
  useChartStore,
} from '@/entities/chart-entry'
import { Button } from '@/shared/ui'

export function ClearDataButton(): ReactElement {
  const clearData = useChartStore(selectClearData)
  const count = useChartStore(selectEntryCount)

  return (
    <Button
      type="button"
      $variant="danger"
      $size="sm"
      disabled={count === 0}
      onClick={clearData}
    >
      Очистить всё
    </Button>
  )
}
