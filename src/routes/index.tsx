import { createFileRoute } from '@tanstack/react-router'

import Homepage from '../app/pages/Homepage'

export const Route = createFileRoute('/')({
  component: Homepage,
})