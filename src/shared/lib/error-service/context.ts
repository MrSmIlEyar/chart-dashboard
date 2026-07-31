import { createContext, useContext } from 'react'

import type { ErrorService } from './types'

export const ErrorServiceContext = createContext<ErrorService | null>(null)

export function useErrorService(): ErrorService {
  const service = useContext(ErrorServiceContext)

  if (service === null) {
    throw new Error('useErrorService must be used inside <ErrorServiceProvider>')
  }

  return service
}
