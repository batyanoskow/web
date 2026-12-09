const ADMIN_USERNAME = String(process.env.ADMIN_USERNAME || 'admin').trim().toLowerCase();
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '12345678';

function login(request, response) {
    const username = String(request.body?.username || '').trim().toLowerCase();
    const password = typeof request.body?.password === 'string' ? request.body.password : '';

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        response.json({ username, role: 'admin' });
        return;
    }

    response.status(401).json({ message: 'Invalid username or password.' });
}

module.exports = {
    login
};
