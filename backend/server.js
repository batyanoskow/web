require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('node:path');
const itemRoutes = require('./routes/itemRoutes');
const authRoutes = require('./routes/authRoutes');
const app = express();
const port = Number(process.env.PORT) || 3000;
const frontendDirectory = path.resolve(__dirname, '../frontend');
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

app.use(express.static(frontendDirectory));

app.get('/login', (request, response) => {
    response.sendFile(path.join(frontendDirectory, 'login.html'));
});

app.get('/admin', (request, response) => {
    response.sendFile(path.join(frontendDirectory, 'admin.html'));
});

app.listen(port, () => {
    console.log(`EcoCabins is available at http://localhost:${port}`);
});
