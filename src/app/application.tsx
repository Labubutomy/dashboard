import { router } from '../shared/router/router'
import { Pages } from '../pages'
import { RouterProvider } from 'atomic-router-react'
import { SidebarLayout } from '../layouts/sidebar-layout'

const AppContent = () => {
  // For now, always show sidebar layout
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
