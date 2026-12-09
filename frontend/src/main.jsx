import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { HashRouter } from 'react-router-dom';
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { store } from './store/store.js';
import '../styles/styles.css';
import './styles/app.css';

createRoot(document.getElementById('react-root')).render(
    <React.StrictMode>
        <Provider store={store}>
            <HashRouter>
                <AuthProvider>
                    <App />
                </AuthProvider>
            </HashRouter>
        </Provider>
    </React.StrictMode>
);
