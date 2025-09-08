import { MoonIcon, SunIcon } from 'lucide-react'
import { useTheme } from 'next-themes'
import { cn } from '../../../lib/utils'


export const ThemeSwitch = () => {
  const { theme, setTheme, systemTheme } = useTheme()
  const actualTheme = (
    theme === 'system' ? systemTheme : theme
  ) as string

  return (
    <button
      className='bg-muted border flex rounded-full w-fit cursor-default group-data-[collapsible=icon]:flex-col'
      type='button'
      onClick={() =>
        setTheme(actualTheme === 'dark' ? 'light' : 'dark')
      }
    >
      <div
        className={cn(
          'p-1.5 rounded-full text-muted-foreground',
          actualTheme === 'light' &&
            'bg-accent text-accent-foreground',
        )}
      >
        <SunIcon className='size-4' />
      </div>
      <div
        className={cn(
          'p-1.5 rounded-full text-muted-foreground',
          actualTheme === 'dark' &&
            'bg-accent text-accent-foreground',
        )}
      >
        <MoonIcon className='size-4' />
      </div>
    </button>
  )
}
