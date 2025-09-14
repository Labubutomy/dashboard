import { createHistoryRouter, createRoute } from 'atomic-router'
import { appStarted } from './init'
import { createBrowserHistory } from 'history'
import { sample } from 'effector'

export const routes = {
  auth: {
    signIn: createRoute(),
    signUp: createRoute(),
  },
  connections: {
    list: createRoute(),
    create: createRoute(),
  },
  queries: {
    create: createRoute(),
    history: createRoute(),
  },
  analytics: {
    list: createRoute(),
    view: createRoute<{ id: string }>(),
  },
  data: {
    list: createRoute(),
    view: createRoute<{ id: string }>(),
  },
}

export const mappedRoutes = [
  {
    route: routes.auth.signIn,
    path: '/auth/sign-in',
  },
  {
    route: routes.auth.signUp,
    path: '/auth/sign-up',
  },
  {
    route: routes.connections.list,
    path: '/connections',
  },
  {
    route: routes.connections.create,
    path: '/connections/create',
  },
  {
    route: routes.queries.create,
    path: '/queries/create',
  },
  {
    route: routes.queries.history,
    path: '/queries',
  },
  {
    route: routes.analytics.list,
    path: '/analytics',
  },
  {
    route: routes.analytics.view,
    path: '/analytics/:id',
  },
  {
    route: routes.data.list,
    path: '/data',
  },
  {
    route: routes.data.view,
    path: '/data/:id',
  },
]

export const router = createHistoryRouter({
  routes: mappedRoutes,
})

sample({
  clock: appStarted,
  fn: () => createBrowserHistory(),
  target: router.setHistory,
})
