import { IntroductoryPage } from '@/pages/introductory/ui/page'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: IntroductoryPage,
})
