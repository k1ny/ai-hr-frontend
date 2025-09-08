import * as React from 'react'
import { Outlet, createRootRoute } from '@tanstack/react-router'
import { RootLayout } from '@/layouts/root/ui/layout'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <React.Fragment>
      <RootLayout>
        <Outlet />
      </RootLayout>
      <TanStackRouterDevtools />
    </React.Fragment>
  )
}
