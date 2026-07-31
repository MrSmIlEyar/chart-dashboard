import type { ReactElement } from 'react'
import styled, { keyframes } from 'styled-components'

const slideIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`

const Viewport = styled.div`
  position: fixed;
  top: ${({ theme }) => theme.spacing(5)};
  right: ${({ theme }) => theme.spacing(5)};
  z-index: 100;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(2)};
  max-width: min(380px, calc(100vw - 32px));
`

const Item = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing(3)};
  padding: ${({ theme }) => theme.spacing(3)} ${({ theme }) => theme.spacing(4)};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.danger};
  border-left-width: 4px;
  border-radius: ${({ theme }) => theme.radii.md};
  box-shadow: ${({ theme }) => theme.shadows.md};
  animation: ${slideIn} 0.18s ease-out;
`

const Message = styled.p`
  flex: 1;
  margin: 0;
  font-size: 13px;
  line-height: 1.45;
  color: ${({ theme }) => theme.colors.text};
`

const CloseButton = styled.button`
  flex-shrink: 0;
  padding: 0;
  width: 20px;
  height: 20px;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  background: transparent;
  border: none;
  color: ${({ theme }) => theme.colors.textMuted};

  &:hover {
    color: ${({ theme }) => theme.colors.text};
  }
`

export interface ToastItem {
  id: string
  message: string
}

export interface ToastViewportProps {
  toasts: readonly ToastItem[]
  onDismiss: (id: string) => void
}

export function ToastViewport({
  toasts,
  onDismiss,
}: ToastViewportProps): ReactElement | null {
  if (toasts.length === 0) {
    return null
  }

  return (
    <Viewport aria-live="assertive">
      {toasts.map((toast) => (
        <Item key={toast.id} role="alert">
          <Message>{toast.message}</Message>
          <CloseButton
            type="button"
            aria-label="Закрыть уведомление"
            onClick={() => {
              onDismiss(toast.id)
            }}
          >
            ×
          </CloseButton>
        </Item>
      ))}
    </Viewport>
  )
}
