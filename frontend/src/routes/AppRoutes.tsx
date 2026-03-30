import { Navigate, Route, Routes } from 'react-router-dom'
import { PortalLayout } from '../layouts/PortalLayout'
import { AdminPage } from '../pages/AdminPage'
import { DealerPage } from '../pages/DealerPage'
import { HomePage } from '../pages/HomePage'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<PortalLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/dealer" element={<DealerPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
