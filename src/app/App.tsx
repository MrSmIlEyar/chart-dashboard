import type { ReactElement } from 'react'

import { DashboardPage } from '@/pages/dashboard'

import { AppThemeProvider, ErrorServiceProvider } from './providers'

export function App(): ReactElement {
  return (
    <AppThemeProvider>
      <ErrorServiceProvider>
        <DashboardPage />
      </ErrorServiceProvider>
    </AppThemeProvider>
  )
}
