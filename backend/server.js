require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('node:path');
const fs = require('node:fs');
const itemRoutes = require('./routes/itemRoutes');
const authRoutes = require('./routes/authRoutes');
const app = express();
const port = Number(process.env.PORT) || 3000;
const frontendDirectory = path.resolve(__dirname, '../frontend');
const buildDirectory = path.join(frontendDirectory, 'dist');
const allowedFrontendOrigins = new Set([
    'http://localhost:5500',
    'http://127.0.0.1:5500',
    'http://localhost:3000',
    'http://127.0.0.1:3000'
]);

app.use(cors({
    origin(origin, callback) {
        callback(null, !origin || allowedFrontendOrigins.has(origin));
    }
}));
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/items', itemRoutes);

app.use(express.static(buildDirectory));

app.get(['/index.html', '/admin', '/catalog', '/cart', '/checkout', '/success', '/items/:id', '/admin.html'], (request, response) => {
    const aliases = { '/index.html': '/', '/admin.html': '/admin' };
    const route = aliases[request.path] || (request.params.id ? `/items/${encodeURIComponent(request.params.id)}` : request.path);
    response.redirect(`/#${route}`);
});

app.get('/', (request, response) => {
    const reactEntry = path.join(buildDirectory, 'react.html');
    if (!fs.existsSync(reactEntry)) {
        response.status(503).send('Build the React frontend with `npm run build` in the frontend directory first.');
        return;
    }
    response.sendFile(reactEntry);
});

app.listen(port, () => {
    console.log(`EcoCabins is available at http://localhost:${port}`);
});
