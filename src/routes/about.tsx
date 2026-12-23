import { createFileRoute } from '@tanstack/react-router'

import About from '../app/pages/About'

export const Route = createFileRoute('/about')({
  component: About,
})