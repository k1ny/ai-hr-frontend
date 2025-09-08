import { SidebarInset, SidebarProvider } from '@/shared/ui/sidebar'

import { AppSidebar } from './app-sidebar'

export const RootLayout = ({
  children,
}: {
  children: React.ReactNode
}) => (
  <SidebarProvider>
      <AppSidebar />
      <SidebarInset>{children}</SidebarInset>
  </SidebarProvider>
)
