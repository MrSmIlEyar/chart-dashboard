import type { ReactElement } from 'react'

import { Button } from '@/shared/ui'

import { selectTheme, selectToggleTheme, useThemeStore } from '../model/store'

export function ThemeToggle(): ReactElement {
  const theme = useThemeStore(selectTheme)
  const toggleTheme = useThemeStore(selectToggleTheme)

  const isDark = theme === 'dark'

  return (
    <Button
      type="button"
      $variant="secondary"
      $size="sm"
      onClick={toggleTheme}
      aria-label={isDark ? 'Включить светлую тему' : 'Включить тёмную тему'}
      title={isDark ? 'Светлая тема' : 'Тёмная тема'}
    >
      {isDark ? '☀️ Светлая' : '🌙 Тёмная'}
    </Button>
  )
}
