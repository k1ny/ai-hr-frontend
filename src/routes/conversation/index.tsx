import { ConversationPage } from '@/pages/conversation'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/conversation/')({
  component: ConversationPage,
})
