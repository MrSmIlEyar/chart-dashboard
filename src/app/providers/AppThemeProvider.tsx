import type { PropsWithChildren, ReactElement } from 'react'
import { ThemeProvider } from 'styled-components'

import { selectTheme, useThemeStore } from '@/features/toggle-theme'
import { themes } from '@/shared/config/theme'

import { GlobalStyle } from '../styles/GlobalStyle'

export function AppThemeProvider({
  children,
}: PropsWithChildren): ReactElement {
  const themeName = useThemeStore(selectTheme)

  return (
    <ThemeProvider theme={themes[themeName]}>
      <GlobalStyle />
      {children}
    </ThemeProvider>
  )
}
