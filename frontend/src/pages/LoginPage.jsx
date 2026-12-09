import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm.jsx';
import Loader from '../components/Loader.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function LoginPage() {
    const { email: signedInEmail, isReady, authenticate } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    if (!isReady) return <main className="auth-screen"><Loader label="Restoring your session..." /></main>;
    if (signedInEmail) return <Navigate to="/" replace />;

    async function submit(event) {
        event.preventDefault();
        setError('');
        setSubmitting(true);
        try {
            await authenticate(email, password);
            navigate(location.state?.from?.pathname || '/', { replace: true });
        } catch (submitError) {
            setError(submitError.response?.data?.message || 'Could not sign in. Check your credentials and try again.');
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <AuthForm
            mode="login"
            title="Welcome back"
            eyebrow="Your cabin begins here"
            submitLabel="Log in"
            email={email}
            password={password}
            setEmail={setEmail}
            setPassword={setPassword}
            error={error}
            submitting={submitting}
            onSubmit={submit}
            footer={<>New to EcoCabins? <Link to="/register">Create an account</Link></>}
            note="Sign in with your registered email or the admin username."
        />
    );
}