import type { ReactElement } from 'react'
import styled from 'styled-components'

import { ThemeToggle } from '@/features/toggle-theme'

const Header = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing(3)};
`

const Titles = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(1)};
`

const Title = styled.h1`
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`

const Subtitle = styled.p`
  margin: 0;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textMuted};
`

export function AppHeader(): ReactElement {
  return (
    <Header>
      <Titles>
        <Title>Панель визуализации данных</Title>
        <Subtitle>
          Введите параметры вручную или загрузите CSV — график обновится сразу.
        </Subtitle>
      </Titles>
      <ThemeToggle />
    </Header>
  )
}
