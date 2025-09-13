import { router } from '../shared/config/router'
import { Pages } from '../pages'
import { RouterProvider } from 'atomic-router-react'

export const App = () => {
  return (
    <RouterProvider router={router}>
      <Pages />
    </RouterProvider>
  )
}
