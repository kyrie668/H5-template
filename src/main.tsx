import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import './index.css'
import AppLayout from '@/layouts/AppLayout'
import { AuthGuard } from '@/components/guard/auth-guard'
import Home from '@/pages/Home'
import NFT from '@/pages/NFT'
import Profile from '@/pages/Profile'
import Login from './pages/Login'

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      // 白名单路由：无需认证
      { index: true, element: <Home /> },
      { path: 'login', element: <Login /> },

      // 受保护的路由：包裹守卫
      { path: 'nft', element: (
        <AuthGuard>
          <NFT />
        </AuthGuard>
      ) },
      { path: 'profile', element: (
        <AuthGuard>
          <Profile />
        </AuthGuard>
      ) },

      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  // <StrictMode>
    <RouterProvider router={router} />
  // </StrictMode>,
)
