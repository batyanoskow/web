import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import SiteLayout from './components/SiteLayout.jsx';
import CartPage from './pages/CartPage.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import AdminPage from './pages/AdminPage.jsx';
import HomePage from './pages/HomePage.jsx';
import ItemPage from './pages/ItemPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import SuccessPage from './pages/SuccessPage.jsx';

function PrivatePages() {
    return (
        <ProtectedRoute>
            <SiteLayout>
                <Outlet />
            </SiteLayout>
        </ProtectedRoute>
    );
}

function AdminPageRoute() {
    return (
        <ProtectedRoute requiredRole="admin">
            <AdminPage />
        </ProtectedRoute>
    );
}

export default function App() {
    return (
        <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route element={<PrivatePages />}>
                <Route index element={<HomePage />} />
                <Route path="catalog" element={<CatalogPage />} />
                <Route path="admin" element={<AdminPageRoute />} />
                <Route path="items/:id" element={<ItemPage />} />
                <Route path="cart" element={<CartPage />} />
                <Route path="checkout" element={<CheckoutPage />} />
                <Route path="success" element={<SuccessPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
        </Routes>
    );
}
