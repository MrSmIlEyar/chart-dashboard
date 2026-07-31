import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PropsWithChildren,
  type ReactElement,
} from 'react'

import {
  selectClearError,
  selectSetError,
  useChartStore,
} from '@/entities/chart-entry'
import {
  ErrorServiceContext,
  type ErrorService,
} from '@/shared/lib/error-service'
import { createId } from '@/shared/lib/uid'
import { ToastViewport, type ToastItem } from '@/shared/ui'

const TOAST_TTL_MS = 6000

/**
 * Глобальный сервис ошибок: подписывается на поле `error` в Zustand-сторе
 * и показывает каждое новое сообщение как toast. Потребители получают его
 * через `useErrorService()`.
 */
export function ErrorServiceProvider({ children }: PropsWithChildren): ReactElement {
  const setError = useChartStore(selectSetError)
  const clearError = useChartStore(selectClearError)
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const timersRef = useRef<number[]>([])

  const dismiss = useCallback((id: string): void => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  useEffect(() => {
    const unsubscribe = useChartStore.subscribe((state, previous) => {
      const { error } = state

      if (error === null || error === previous.error) {
        return
      }

      const id = createId()
      setToasts((current) => [...current, { id, message: error }])
      timersRef.current.push(
        window.setTimeout(() => {
          dismiss(id)
        }, TOAST_TTL_MS),
      )

      // Дальше за сообщение отвечает очередь toast-ов.
      clearError()
    })

    return unsubscribe
  }, [clearError, dismiss])

  useEffect(() => {
    const timers = timersRef
    return () => {
      timers.current.forEach((timer) => {
        window.clearTimeout(timer)
      })
      timers.current = []
    }
  }, [])

  const service = useMemo<ErrorService>(
    () => ({
      handleError: (message) => {
        setError(message)
      },
      clearError: () => {
        clearError()
        setToasts([])
      },
    }),
    [clearError, setError],
  )

  return (
    <ErrorServiceContext value={service}>
      {children}
      <ToastViewport toasts={toasts} onDismiss={dismiss} />
    </ErrorServiceContext>
  )
}
