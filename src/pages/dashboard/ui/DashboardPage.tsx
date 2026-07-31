import type { ReactElement } from 'react'
import styled from 'styled-components'

import { AppHeader } from '@/widgets/app-header'
import { ChartPanel } from '@/widgets/chart-panel'
import { DataFormPanel } from '@/widgets/data-form-panel'

const Container = styled.main`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(6)};
  width: min(1360px, 100%);
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing(8)} ${({ theme }) => theme.spacing(6)};
`

const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(300px, 380px) minmax(0, 1fr);
  gap: ${({ theme }) => theme.spacing(6)};
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
  }
`

export function DashboardPage(): ReactElement {
  return (
    <Container>
      <AppHeader />
      <Layout>
        <DataFormPanel />
        <ChartPanel />
      </Layout>
    </Container>
  )
}
