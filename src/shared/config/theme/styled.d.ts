import 'styled-components'

import type { AppTheme } from './types'

declare module 'styled-components' {
  // Тема styled-components — это ровно наш AppTheme.
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface DefaultTheme extends AppTheme {}
}
