import { createBrowserRouter } from 'react-router-dom'
import MainLayout from './components/layout/MainLayout'
import SignUpPage from './features/auth/pages/SignUpPage'

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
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
    ],
  },
])