import { createFileRoute } from '@tanstack/react-router'

import Dashboard from '../app/pages/Dashboard'

export const Route = createFileRoute('/dashboard')({
  component: Dashboard,
})