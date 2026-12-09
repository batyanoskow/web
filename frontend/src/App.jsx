import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import SiteLayout from './components/SiteLayout.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import AdminPage from './pages/AdminPage.jsx';
import CartPage from './pages/CartPage.jsx';
import HomePage from './pages/HomePage.jsx';
import ItemPage from './pages/ItemPage.jsx';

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
                <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
        </Routes>
    );
}
