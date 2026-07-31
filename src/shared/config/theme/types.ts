export type ThemeName = 'light' | 'dark'

export interface AppTheme {
  name: ThemeName
  colors: {
    background: string
    surface: string
    surfaceMuted: string
    border: string
    text: string
    textMuted: string
    primary: string
    primaryHover: string
    primaryContrast: string
    danger: string
    dangerHover: string
    success: string
    series: readonly [string, string, string]
  }
  radii: {
    sm: string
    md: string
    lg: string
  }
  spacing: (step: number) => string
  shadows: {
    sm: string
    md: string
  }
  fonts: {
    base: string
  }
}
