import { createHistoryRouter, createRoute } from 'atomic-router'
import { appStarted } from './init'
import { createBrowserHistory } from 'history'
import { sample } from 'effector'

export const routes = {
  auth: createRoute(),
  customerDashboard: createRoute(),
  taskDetails: createRoute<{ id: string }>(),
  developerDashboard: createRoute(),
  userProfile: createRoute(),
  adminPanel: createRoute(),
  billing: createRoute(),
  notifications: createRoute(),
}

export const mappedRoutes = [
  {
    route: routes.auth,
    path: '/auth',
  },
  {
    route: routes.customerDashboard,
    path: '/',
  },
  {
    route: routes.customerDashboard,
    path: '/customer/dashboard',
  },
  {
    route: routes.taskDetails,
    path: '/tasks/:id',
  },
  {
    route: routes.developerDashboard,
    path: '/developer/dashboard',
  },
  {
    route: routes.userProfile,
    path: '/profile',
  },
  {
    route: routes.adminPanel,
    path: '/admin',
  },
  {
    route: routes.billing,
    path: '/billing',
  },
  {
    route: routes.notifications,
    path: '/notifications',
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
