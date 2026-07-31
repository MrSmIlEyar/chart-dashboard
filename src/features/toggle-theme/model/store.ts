import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import type { ThemeName } from '@/shared/config/theme'

export interface ThemeState {
  theme: ThemeName
  setTheme: (theme: ThemeName) => void
  toggleTheme: () => void
}

function getPreferredTheme(): ThemeName {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: getPreferredTheme(),
      setTheme: (theme) => {
        set({ theme })
      },
      toggleTheme: () => {
        set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' }))
      },
    }),
    { name: 'chart-dashboard-theme' },
  ),
)

export const selectTheme = (state: ThemeState): ThemeName => state.theme
export const selectToggleTheme = (state: ThemeState): ThemeState['toggleTheme'] =>
  state.toggleTheme
