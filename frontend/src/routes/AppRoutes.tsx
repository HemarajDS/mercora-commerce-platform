import { Navigate, Route, Routes } from 'react-router-dom'
import { PortalLayout } from '../layouts/PortalLayout'
import { AdminPage } from '../pages/AdminPage'
import { AccountPage } from '../pages/AccountPage'
import { CartPage } from '../pages/CartPage'
import { CheckoutPage } from '../pages/CheckoutPage'
import { DealerPage } from '../pages/DealerPage'
import { HomePage } from '../pages/HomePage'
import { ProductDetailPage } from '../pages/ProductDetailPage'
import { ProductListingPage } from '../pages/ProductListingPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<PortalLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/products" element={<ProductListingPage />} />
        <Route path="/products/:slug" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/dealer" element={<DealerPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
