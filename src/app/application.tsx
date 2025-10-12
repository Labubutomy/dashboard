import { router } from '../shared/router/router'
import { Pages } from '../pages'
import { RouterProvider } from 'atomic-router-react'
import { SidebarLayout } from '../layouts/sidebar-layout'

export const App = () => {
  return (
    <RouterProvider router={router}>
      <SidebarLayout>
        <Pages />
      </SidebarLayout>
    </RouterProvider>
  )
}
