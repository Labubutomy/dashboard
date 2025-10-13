import { router } from '../shared/router/router'
import { Pages } from '../pages/index'
import { RouterProvider } from 'atomic-router-react'
import { SidebarLayout } from '../layouts/sidebar-layout'
import { PrivateRoute } from '@shared/ui/private-route'

const AppContent = () => {
  return (
    <SidebarLayout>
      <Pages />
    </SidebarLayout>
  )
}

export const App = () => {
  return (
    <RouterProvider router={router}>
      <AppContent />
    </RouterProvider>
  )
}
