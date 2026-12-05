import { createBrowserRouter } from 'react-router-dom'
import SignUpPage from './features/auth/pages/SignUpPage'

export const router = createBrowserRouter([

      {
        path: '/',
        element: <div>Home Page</div>,
      },
      {
        path: '/signup',
        element: <SignUpPage />,
      },
      {
        path: '/login',
        element: <div>Login Page</div>,
      },
 
])