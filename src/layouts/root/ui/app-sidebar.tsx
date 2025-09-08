'use client'

import {
    icons,
  LayoutGridIcon,
  ListTodoIcon,
  MonitorPlayIcon,
  WorkflowIcon,
} from 'lucide-react'
import * as React from 'react'

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from '@/shared/ui/sidebar'
import { ThemeSwitch } from '@/layouts/root/ui/theme-switch'
import { AppInfo } from './app-info'
import { NavGroup } from './nav-group'

const data = {
  info: {
    logo: icons.Airplay,
    name: 'AI HR',
  },

}

export const AppSidebar = ({
  ...props
}: React.ComponentProps<typeof Sidebar>) => (
  <Sidebar collapsible='icon' {...props}>
    <SidebarHeader>
      <AppInfo info={data.info} />
    </SidebarHeader>
      <SidebarContent>
        <NavGroup items={[]} label='Скоро...' />
      </SidebarContent>
    <SidebarFooter>
      <ThemeSwitch />
    </SidebarFooter>
    <SidebarRail />
  </Sidebar>
)
