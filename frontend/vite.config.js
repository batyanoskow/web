import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const root = fileURLToPath(new URL('.', import.meta.url));

function rewriteToReactEntry(request, response, next) {
    const requestUrl = new URL(request.url, 'http://localhost');
    const path = requestUrl.pathname;
    const routeAliases = {
        '/login': '/login',
        '/register': '/register',
        '/admin': '/admin',
        '/catalog': '/catalog',
        '/cart': '/cart',
        '/checkout': '/checkout',
        '/success': '/success',
        '/login.html': '/login',
        '/admin.html': '/admin'
    };
    const itemRoute = path.match(/^\/items\/([^/]+)$/);
    const reactRoute = routeAliases[path] || (itemRoute ? `/items/${encodeURIComponent(decodeURIComponent(itemRoute[1]))}` : null);

    if (reactRoute) {
        response.writeHead(302, { Location: `/#${reactRoute}` });
        response.end();
        return;
    }
    if (path === '/' || path === '/index.html') request.url = `/react.html${requestUrl.search}`;
    next();
}

export default defineConfig({
    root,
    plugins: [
        react(),
        {
            name: 'react-root-entry',
            configureServer(server) {
                server.middlewares.use(rewriteToReactEntry);
            },
            configurePreviewServer(server) {
                server.middlewares.use(rewriteToReactEntry);
            }
        }
    ],
    server: {
        port: 5500,
        strictPort: true,
        open: '/',
        proxy: {
            '/api': {
                target: 'http://localhost:3000',
                changeOrigin: true
            }
        }
    },
    build: {
        outDir: 'dist',
        rollupOptions: {
            input: fileURLToPath(new URL('./react.html', import.meta.url))
        }
    }
});
