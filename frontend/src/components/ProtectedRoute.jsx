import { Navigate, useLocation } from 'react-router-dom';
import { readStoredSession, useAuth } from '../context/AuthContext.jsx';
import Loader from './Loader.jsx';

export default function ProtectedRoute({ children, requiredRole }) {
    const { email, role, isReady } = useAuth();
    const location = useLocation();

    if (!readStoredSession()) return <Navigate to="/login" replace state={{ from: location }} />;
    if (!isReady) return <main className="auth-screen"><Loader label="Restoring your session..." /></main>;
    if (!email) return <Navigate to="/login" replace state={{ from: location }} />;
    if (requiredRole && role !== requiredRole) return <Navigate to="/" replace />;
    return children;
}
