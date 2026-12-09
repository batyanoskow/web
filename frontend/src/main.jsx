import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App.jsx';
import { ItemsProvider } from './context/ItemsContext.jsx';
import '../styles/styles.css';
import './styles/app.css';

createRoot(document.getElementById('react-root')).render(
    <React.StrictMode>
        <HashRouter>
            <ItemsProvider>
                <App />
            </ItemsProvider>
        </HashRouter>
    </React.StrictMode>
);
