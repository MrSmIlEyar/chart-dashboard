import type { ComponentPropsWithRef, ReactElement } from 'react'
import styled from 'styled-components'

const Wrapper = styled.label`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(1.5)};
`

const LabelText = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textMuted};
`

const StyledInput = styled.input<{ $invalid: boolean }>`
  width: 100%;
  padding: ${({ theme }) => theme.spacing(2.5)} ${({ theme }) => theme.spacing(3)};
  font-family: inherit;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid
    ${({ theme, $invalid }) =>
      $invalid ? theme.colors.danger : theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.sm};
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;

  &:focus {
    outline: none;
    border-color: ${({ theme, $invalid }) =>
      $invalid ? theme.colors.danger : theme.colors.primary};
    box-shadow: 0 0 0 3px
      ${({ theme, $invalid }) =>
        $invalid ? `${theme.colors.danger}33` : `${theme.colors.primary}33`};
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.textMuted};
    opacity: 0.7;
  }
`

const ErrorText = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.danger};
`

export interface FieldProps extends ComponentPropsWithRef<'input'> {
  label: string
  error?: string | undefined
}

export function Field({ label, error, ...inputProps }: FieldProps): ReactElement {
  return (
    <Wrapper>
      <LabelText>{label}</LabelText>
      <StyledInput
        $invalid={Boolean(error)}
        aria-invalid={Boolean(error)}
        {...inputProps}
      />
      {error !== undefined && error !== '' ? <ErrorText role="alert">{error}</ErrorText> : null}
    </Wrapper>
  )
}
