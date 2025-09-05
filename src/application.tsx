import { QueryClient } from '@tanstack/react-query'
import { createRouter } from '@tanstack/react-router'

import type { ProvidersProps } from './providers'

import { Providers } from './providers'
import { routeTree } from './routeTree.gen'

const queryClient = new QueryClient()
window.__TANSTACK_QUERY_CLIENT__ = queryClient

const router = createRouter({ context: { queryClient }, routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

const providersProps: ProvidersProps = {
  router: { router },
  queryClient: { client: queryClient },
  theme: {
    attribute: 'class',
    defaultTheme: 'system',
    enableSystem: true,
    disableTransitionOnChange: true,
  },
}

export const Application = () => <Providers {...providersProps} />
