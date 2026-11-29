import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import SiteLayout from './components/layout/SiteLayout'
import { AuthProvider } from './context/AuthContext'
import { InquiryProvider } from './context/InquiryContext'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import ContactPage from './pages/ContactPage'
import ProjectPage from './pages/ProjectPage'

// The admin area is only for the owner, so it's split out of the public bundle.
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'))
const RequireAdmin = lazy(() => import('./pages/admin/AdminLayout').then((m) => ({ default: m.RequireAdmin })))
const Login = lazy(() => import('./pages/admin/Login'))
const Inquiries = lazy(() => import('./pages/admin/Inquiries'))
const InquiryDetail = lazy(() => import('./pages/admin/InquiryDetail'))
const Packages = lazy(() => import('./pages/admin/Packages'))

function AdminFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center text-muted" role="status">
      Loading…
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <InquiryProvider>
          <Routes>
            <Route element={<SiteLayout />}>
              <Route index element={<Home />} />
              <Route path="work/:slug" element={<ProjectPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="*" element={<NotFound />} />
            </Route>

            <Route
              path="admin/login"
              element={
                <Suspense fallback={<AdminFallback />}>
                  <Login />
                </Suspense>
              }
            />
            <Route
              path="admin"
              element={
                <Suspense fallback={<AdminFallback />}>
                  <RequireAdmin>
                    <AdminLayout />
                  </RequireAdmin>
                </Suspense>
              }
            >
              <Route index element={<Inquiries />} />
              <Route path="inquiries/:id" element={<InquiryDetail />} />
              <Route path="packages" element={<Packages />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </InquiryProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
