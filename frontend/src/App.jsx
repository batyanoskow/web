import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import SiteLayout from './components/SiteLayout.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import HomePage from './pages/HomePage.jsx';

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
                <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
        </Routes>
    );
}
