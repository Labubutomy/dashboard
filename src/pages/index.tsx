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

// Debug component to see what's happening
const DebugPages = () => {
  console.log('Pages component rendered')
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Debug: Pages Component</h1>
      <p>If you see this, the Pages component is working.</p>
      <p>Current URL: {window.location.pathname}</p>
    </div>
  )
}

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
  otherwise: DebugPages, // Show debug component if no route matches
})
