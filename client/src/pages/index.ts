import { createRoutesView } from 'atomic-router-react'
import { SignUpRoute } from './auth/sign-up'
import { SignInRoute } from './auth/sign-in'
import { QueriesRoute } from './queries'
import { DataRoute } from './data'
import { ConnectionsRoute } from './connections'
import { AnalyticsRoute } from './analytics'

export const Pages = createRoutesView({
  routes: [SignUpRoute, SignInRoute, QueriesRoute, DataRoute, ConnectionsRoute, AnalyticsRoute],
})
