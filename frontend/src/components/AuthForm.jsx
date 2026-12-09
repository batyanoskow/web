import { Link } from 'react-router-dom';

export default function AuthForm({
    mode,
    title,
    eyebrow,
    submitLabel,
    email,
    password,
    confirmPassword,
    setEmail,
    setPassword,
    setConfirmPassword,
    error,
    submitting,
    onSubmit,
    footer,
    note
}) {
    const registering = mode === 'register';

    return (
        <main className="auth-screen">
            <Link to="/login" className="auth-brand">EcoCabins</Link>
            <form className="catalog__form auth-form" onSubmit={onSubmit}>
                <p className="catalog__eyebrow">{eyebrow}</p>
                <h1 className="catalog__form-title">{title}</h1>
                {error && <p className="auth-error" role="alert">{error}</p>}
                <label className="catalog__field" htmlFor={`${mode}-email`}>
                    <span className="catalog__label">{registering ? 'Email address' : 'Email or username'}</span>
                    <input className="catalog__input" id={`${mode}-email`} type={registering ? 'email' : 'text'} autoComplete={registering ? 'email' : 'username'} required maxLength="254" value={email} onChange={(event) => setEmail(event.target.value)} />
                </label>
                <label className="catalog__field" htmlFor={`${mode}-password`}>
                    <span className="catalog__label">Password</span>
                    <input className="catalog__input" id={`${mode}-password`} type="password" autoComplete={registering ? 'new-password' : 'current-password'} minLength={registering ? 8 : 1} maxLength="72" required value={password} onChange={(event) => setPassword(event.target.value)} />
                </label>
                {registering && (
                    <label className="catalog__field" htmlFor="register-confirm-password">
                        <span className="catalog__label">Confirm password</span>
                        <input className="catalog__input" id="register-confirm-password" type="password" autoComplete="new-password" minLength="8" maxLength="72" required value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} />
                    </label>
                )}
                <button className="btn btn--primary catalog__submit" type="submit" disabled={submitting}>{submitting ? 'Please wait...' : submitLabel}</button>
                <p className="auth-form__footer">{footer}</p>
                <p className="auth-form__note">{note}</p>
            </form>
        </main>
    );
}