import * as React from 'react'
import { Outlet, createRootRoute } from '@tanstack/react-router'
import { RootLayout } from '@/layouts/root/ui/layout'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <React.Fragment>
      <RootLayout>
        <Outlet />
      </RootLayout>
    </React.Fragment>
  )
}
