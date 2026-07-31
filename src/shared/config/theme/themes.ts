import type { AppTheme, ThemeName } from './types'

const BASE_FONT =
  "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"

const spacing = (step: number): string => `${step * 4}px`

const radii: AppTheme['radii'] = {
  sm: '6px',
  md: '10px',
  lg: '16px',
}

export const lightTheme: AppTheme = {
  name: 'light',
  colors: {
    background: '#f4f6fb',
    surface: '#ffffff',
    surfaceMuted: '#eef1f7',
    border: '#d9dfeb',
    text: '#131a2a',
    textMuted: '#5f6b85',
    primary: '#3358e0',
    primaryHover: '#2745bb',
    primaryContrast: '#ffffff',
    danger: '#d13b3b',
    dangerHover: '#b02f2f',
    success: '#1f9d68',
    series: ['#3358e0', '#1f9d68', '#e0850f'],
  },
  radii,
  spacing,
  shadows: {
    sm: '0 1px 2px rgba(19, 26, 42, 0.08)',
    md: '0 8px 24px rgba(19, 26, 42, 0.10)',
  },
  fonts: { base: BASE_FONT },
}

export const darkTheme: AppTheme = {
  name: 'dark',
  colors: {
    background: '#0f1320',
    surface: '#171d2e',
    surfaceMuted: '#1f2740',
    border: '#2c3550',
    text: '#e8ecf7',
    textMuted: '#98a3bf',
    primary: '#6d8cff',
    primaryHover: '#8aa2ff',
    primaryContrast: '#0f1320',
    danger: '#ef6a6a',
    dangerHover: '#f28585',
    success: '#4ecf96',
    series: ['#6d8cff', '#4ecf96', '#f0a93b'],
  },
  radii,
  spacing,
  shadows: {
    sm: '0 1px 2px rgba(0, 0, 0, 0.4)',
    md: '0 8px 24px rgba(0, 0, 0, 0.45)',
  },
  fonts: { base: BASE_FONT },
}

export const themes: Record<ThemeName, AppTheme> = {
  light: lightTheme,
  dark: darkTheme,
}
