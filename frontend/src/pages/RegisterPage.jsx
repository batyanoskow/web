import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm.jsx';
import Loader from '../components/Loader.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function RegisterPage() {
    const { email: signedInEmail, isReady, registerAccount } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    if (!isReady) return <main className="auth-screen"><Loader label="Restoring your session..." /></main>;
    if (signedInEmail) return <Navigate to="/" replace />;

    async function submit(event) {
        event.preventDefault();
        setError('');
        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }
        setSubmitting(true);
        try {
            await registerAccount(email, password);
            navigate('/', { replace: true });
        } catch (submitError) {
            setError(submitError.response?.data?.message || 'Could not create your account. Please try again.');
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <AuthForm
            mode="register"
            title="Create your account"
            eyebrow="Make room for slower living"
            submitLabel="Create account"
            email={email}
            password={password}
            confirmPassword={confirmPassword}
            setEmail={setEmail}
            setPassword={setPassword}
            setConfirmPassword={setConfirmPassword}
            error={error}
            submitting={submitting}
            onSubmit={submit}
            footer={<>Already registered? <Link to="/login">Log in</Link></>}
            note="Passwords must contain at least 8 characters."
        />
    );
}