import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import SiteLayout from './components/SiteLayout.jsx';
import CartPage from './pages/CartPage.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import AdminPage from './pages/AdminPage.jsx';
import HomePage from './pages/HomePage.jsx';
import ItemPage from './pages/ItemPage.jsx';
import SuccessPage from './pages/SuccessPage.jsx';

function SitePages() {
    return (
        <SiteLayout>
            <Outlet />
        </SiteLayout>
    );
}

export default function App() {
    return (
        <Routes>
            <Route element={<SitePages />}>
                <Route index element={<HomePage />} />
                <Route path="catalog" element={<CatalogPage />} />
                <Route path="admin" element={<AdminPage />} />
                <Route path="items/:id" element={<ItemPage />} />
                <Route path="cart" element={<CartPage />} />
                <Route path="checkout" element={<CheckoutPage />} />
                <Route path="success" element={<SuccessPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
        </Routes>
    );
}
