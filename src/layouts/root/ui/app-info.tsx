import { Link } from '@tanstack/react-router'

import { SidebarMenuButton } from '@/shared/ui/sidebar'

export const AppInfo = ({
  info: { logo: Logo, name },
}: {
  info: {
    logo: React.ComponentType<React.ComponentProps<'svg'>>
    name: string
  }
}) => (
  <SidebarMenuButton size='lg' asChild>
    <Link to='/'>
      <div className='bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg'>
        <Logo className='size-4' />
      </div>
      <div className='grid flex-1 text-left text-sm leading-tight'>
        <span className='truncate font-medium'>{name}</span>
      </div>
    </Link>
  </SidebarMenuButton>
)
