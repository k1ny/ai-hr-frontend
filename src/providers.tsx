import type { QueryClientProviderProps } from '@tanstack/react-query'
import type { RouterProps } from '@tanstack/react-router'
import type { ThemeProviderProps } from 'next-themes'

import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from '@tanstack/react-router'
import { ThemeProvider } from 'next-themes'

type OmitChildren<T> = Omit<T, 'children'>

export interface ProvidersProps {
  queryClient: OmitChildren<QueryClientProviderProps>
  router: OmitChildren<RouterProps>
  theme: OmitChildren<ThemeProviderProps>
}

export const Providers = ({
  router,
  queryClient,
  theme,
}: ProvidersProps) => (
  <ThemeProvider {...theme}>
    <QueryClientProvider {...queryClient}>
      <RouterProvider {...router} />
    </QueryClientProvider>
  </ThemeProvider>
)
