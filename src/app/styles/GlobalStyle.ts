import { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html,
  body,
  #root {
    min-height: 100%;
  }

  body {
    margin: 0;
    font-family: ${({ theme }) => theme.fonts.base};
    font-size: 14px;
    line-height: 1.5;
    color: ${({ theme }) => theme.colors.text};
    background: ${({ theme }) => theme.colors.background};
    -webkit-font-smoothing: antialiased;
    transition:
      background-color 0.2s ease,
      color 0.2s ease;
  }

  input[type='number'] {
    appearance: textfield;
  }

  input[type='number']::-webkit-outer-spin-button,
  input[type='number']::-webkit-inner-spin-button {
    margin: 0;
    -webkit-appearance: none;
  }

  /* ApexCharts должен наследовать нашу тему, а не свои дефолтные цвета. */
  .apexcharts-canvas .apexcharts-tooltip {
    background: ${({ theme }) => theme.colors.surface} !important;
    border-color: ${({ theme }) => theme.colors.border} !important;
    color: ${({ theme }) => theme.colors.text};
  }

  .apexcharts-canvas .apexcharts-tooltip-title {
    background: ${({ theme }) => theme.colors.surfaceMuted} !important;
    border-color: ${({ theme }) => theme.colors.border} !important;
  }
`
