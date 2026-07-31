import styled, { css } from 'styled-components'

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost'
export type ButtonSize = 'sm' | 'md'

export interface ButtonProps {
  $variant?: ButtonVariant
  $size?: ButtonSize
  $fullWidth?: boolean
}

export const Button = styled.button<ButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing(2)};
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.radii.sm};
  font-family: inherit;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease;
  width: ${({ $fullWidth = false }) => ($fullWidth ? '100%' : 'auto')};

  ${({ $size = 'md', theme }) =>
    $size === 'sm'
      ? css`
          padding: ${theme.spacing(1)} ${theme.spacing(2)};
          font-size: 13px;
        `
      : css`
          padding: ${theme.spacing(2.5)} ${theme.spacing(4)};
          font-size: 14px;
        `}

  ${({ $variant = 'primary', theme }) => {
    switch ($variant) {
      case 'secondary':
        return css`
          background: ${theme.colors.surfaceMuted};
          border-color: ${theme.colors.border};
          color: ${theme.colors.text};
          &:hover:not(:disabled) {
            border-color: ${theme.colors.primary};
            color: ${theme.colors.primary};
          }
        `
      case 'danger':
        return css`
          background: transparent;
          border-color: ${theme.colors.border};
          color: ${theme.colors.danger};
          &:hover:not(:disabled) {
            background: ${theme.colors.danger};
            border-color: ${theme.colors.danger};
            color: ${theme.colors.primaryContrast};
          }
        `
      case 'ghost':
        return css`
          background: transparent;
          color: ${theme.colors.textMuted};
          &:hover:not(:disabled) {
            color: ${theme.colors.text};
          }
        `
      case 'primary':
      default:
        return css`
          background: ${theme.colors.primary};
          color: ${theme.colors.primaryContrast};
          &:hover:not(:disabled) {
            background: ${theme.colors.primaryHover};
          }
        `
    }
  }}

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 2px;
  }
`
