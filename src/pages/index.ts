import { createRoutesView } from 'atomic-router-react'
import { routes } from '@shared/router/router'
import { AuthPage } from './auth'
import { CustomerDashboard } from './customer-dashboard'
import { TaskDetails } from './task-details'
import { DeveloperDashboard } from './developer-dashboard'
import { UserProfile } from './user-profile'
import { AdminPanel } from './admin-panel'
import { Billing } from './billing'
import { Notifications } from './notifications'

export const Pages = createRoutesView({
  routes: [
    { route: routes.auth, view: AuthPage },
    { route: routes.customerDashboard, view: CustomerDashboard },
    { route: routes.taskDetails, view: TaskDetails },
    { route: routes.developerDashboard, view: DeveloperDashboard },
    { route: routes.userProfile, view: UserProfile },
    { route: routes.adminPanel, view: AdminPanel },
    { route: routes.billing, view: Billing },
    { route: routes.notifications, view: Notifications },
  ],
})
