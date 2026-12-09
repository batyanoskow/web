import { createContext, useContext, useEffect, useState } from 'react';
import { getSession, login, logout as requestLogout, register } from '../api/auth.js';

const AuthContext = createContext(null);
const STORAGE_KEY = 'ecocabins_auth';

export function readStoredSession() {
    try {
        const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return stored && typeof stored.email === 'string' && stored.email ? stored : null;
    } catch {
        return null;
    }
}

export function AuthProvider({ children }) {
    const [session, setSession] = useState(readStoredSession);
    const [isReady, setIsReady] = useState(() => !readStoredSession());

    useEffect(() => {
        if (!readStoredSession()) return undefined;

        let active = true;
        getSession()
            .then((restoredSession) => {
                if (!active) return;
                localStorage.setItem(STORAGE_KEY, JSON.stringify(restoredSession));
                setSession(restoredSession);
            })
            .catch(() => {
                if (!active) return;
                localStorage.removeItem(STORAGE_KEY);
                setSession(null);
            })
            .finally(() => { if (active) setIsReady(true); });

        return () => { active = false; };
    }, []);

    async function authenticate(nextEmail, password) {
        const nextSession = await login(nextEmail.trim().toLowerCase(), password);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(nextSession));
        setSession(nextSession);
        setIsReady(true);
        return nextSession;
    }

    async function registerAccount(nextEmail, password) {
        const nextSession = await register(nextEmail.trim().toLowerCase(), password);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(nextSession));
        setSession(nextSession);
        setIsReady(true);
        return nextSession;
    }

    async function logout() {
        try {
            await requestLogout();
        } finally {
            localStorage.removeItem(STORAGE_KEY);
            setSession(null);
        }
    }

    return (
        <AuthContext.Provider value={{
            email: session?.email || '',
            role: session?.role || '',
            isAdmin: session?.role === 'admin',
            isReady,
            authenticate,
            registerAccount,
            logout
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used inside AuthProvider.');
    if (readStoredSession()) return context;
    return { ...context, email: '', role: '', isAdmin: false };
}
