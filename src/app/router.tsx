import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'

import { AboutPage } from '@/features/about'
import { HomePage } from '@/features/home'
import { ServicePage, ServicesPage } from '@/features/services'
import { SiteLayout } from '@/layouts/site-layout'
import { ROUTES } from '@/constants/routes'

const router = createBrowserRouter([
  {
    element: <SiteLayout />,
    children: [
      { path: ROUTES.home, element: <HomePage /> },
      { path: ROUTES.services, element: <ServicesPage /> },
      { path: ROUTES.service, element: <ServicePage /> },
      { path: ROUTES.about, element: <AboutPage /> },
      // Loaded on demand: the contact page pulls in Axios, and neither is on the home page.
      {
        path: ROUTES.blog,
        lazy: () => import('@/features/blog').then((m) => ({ Component: m.BlogPage })),
      },
      {
        path: ROUTES.contact,
        lazy: () => import('@/features/contact').then((m) => ({ Component: m.ContactPage })),
      },
      {
        path: ROUTES.privacy,
        lazy: () => import('@/features/legal').then((m) => ({ Component: m.PrivacyPage })),
      },
      {
        path: ROUTES.cookies,
        lazy: () => import('@/features/legal').then((m) => ({ Component: m.CookiesPage })),
      },
      { path: '*', element: <Navigate to={ROUTES.home} replace /> },
    ],
  },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
