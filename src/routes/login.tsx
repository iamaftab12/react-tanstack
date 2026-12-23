import { createFileRoute } from '@tanstack/react-router'

import Login from '../app/pages/Login'

export const Route = createFileRoute('/login')({
  component: Login,
})