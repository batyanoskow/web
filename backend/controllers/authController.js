const { createHmac, timingSafeEqual } = require('node:crypto');
const { readFileSync, writeFileSync } = require('node:fs');
const path = require('node:path');
const bcrypt = require('bcryptjs');

const COOKIE_NAME = 'ecocabins_session';
const TOKEN_LIFETIME_SECONDS = 8 * 60 * 60;
const TOKEN_SECRET = process.env.TOKEN_SECRET;
const USERS_FILE = path.join(__dirname, '../data/users.json');
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ADMIN_USERNAME = String(process.env.ADMIN_USERNAME || 'admin').trim().toLowerCase();
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '12345678';
const revokedSessions = new Map();

function safeEqual(first, second) {
    const firstBuffer = Buffer.from(String(first));
    const secondBuffer = Buffer.from(String(second));
    return firstBuffer.length === secondBuffer.length && timingSafeEqual(firstBuffer, secondBuffer);
}

function sign(payload) {
    return createHmac('sha256', TOKEN_SECRET).update(payload).digest('base64url');
}

function createToken(session) {
    const payload = Buffer.from(JSON.stringify(session)).toString('base64url');
    return `${payload}.${sign(payload)}`;
}

function getCookie(request, cookieName) {
    const cookies = request.headers.cookie || '';
    const entry = cookies.split(';').map((cookie) => cookie.trim())
        .find((cookie) => cookie.startsWith(`${cookieName}=`));
    return entry ? entry.slice(cookieName.length + 1) : null;
}

function getSessionUser(request) {
    const token = getCookie(request, COOKIE_NAME);
    if (!token) return null;
    const revokedUntil = revokedSessions.get(token);
    if (revokedUntil) {
        if (revokedUntil > Math.floor(Date.now() / 1000)) return null;
        revokedSessions.delete(token);
    }

    const [payload, signature, extra] = token.split('.');
    if (!payload || !signature || extra !== undefined || !safeEqual(signature, sign(payload))) return null;

    try {
        const session = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
        if (!session.email || !['admin', 'user'].includes(session.role) || !Number.isInteger(session.expiresAt)) return null;
        return session.expiresAt > Math.floor(Date.now() / 1000) ? session : null;
    } catch {
        return null;
    }
}

function requireAdmin(request, response, next) {
    const user = getSessionUser(request);
    if (!user) {
        response.status(401).json({ message: 'Authentication is required.' });
        return;
    }
    if (user.role !== 'admin') {
        response.status(403).json({ message: 'Administrator access is required.' });
        return;
    }
    next();
}

function readUsers() {
    try {
        return JSON.parse(readFileSync(USERS_FILE, 'utf8'));
    } catch (error) {
        if (error.code === 'ENOENT') return {};
        throw error;
    }
}

function writeUsers(users) {
    writeFileSync(USERS_FILE, `${JSON.stringify(users, null, 2)}\n`, { mode: 0o600 });
}

async function initializeAdmin() {
    if (!TOKEN_SECRET || Buffer.byteLength(TOKEN_SECRET, 'utf8') < 32) {
        throw new Error('TOKEN_SECRET must contain at least 32 bytes. Configure it in backend/.env.');
    }

    const users = readUsers();
    const admin = users[ADMIN_USERNAME];
    if (!admin || admin.role !== 'admin' || typeof admin.passwordHash !== 'string') {
        users[ADMIN_USERNAME] = {
            passwordHash: await bcrypt.hash(ADMIN_PASSWORD, 12),
            role: 'admin'
        };
        writeUsers(users);
    }
}

function startSession(response, email, role, statusCode = 200) {
    const token = createToken({ email, role, expiresAt: Math.floor(Date.now() / 1000) + TOKEN_LIFETIME_SECONDS });
    setAuthCookie(response, token);
    response.status(statusCode).json({ email, role });
}

function setAuthCookie(response, token) {
    const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
    response.setHeader('Set-Cookie', `${COOKIE_NAME}=${token}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${TOKEN_LIFETIME_SECONDS}${secure}`);
}

async function login(request, response) {
    const email = String(request.body?.email || request.body?.username || '').trim().toLowerCase();
    const password = typeof request.body?.password === 'string' ? request.body.password : '';
    const account = readUsers()[email];
    if (account && typeof account.passwordHash === 'string' && Buffer.byteLength(password, 'utf8') <= 72) {
        const passwordMatches = await bcrypt.compare(password, account.passwordHash);
        if (passwordMatches) {
            startSession(response, email, account.role === 'admin' && email === ADMIN_USERNAME ? 'admin' : 'user');
            return;
        }
    }

    response.status(401).json({ message: 'Invalid email or password.' });
}

async function register(request, response) {
    const email = String(request.body?.email || '').trim().toLowerCase();
    const password = typeof request.body?.password === 'string' ? request.body.password : '';
    const passwordBytes = Buffer.byteLength(password, 'utf8');

    if (!EMAIL_PATTERN.test(email) || email.length > 254) {
        response.status(400).json({ message: 'Enter a valid email address.' });
        return;
    }
    if (password.length < 8 || passwordBytes > 72) {
        response.status(400).json({ message: 'Password must contain at least 8 characters and no more than 72 UTF-8 bytes.' });
        return;
    }

    const users = readUsers();
    if (email === ADMIN_USERNAME || users[email]) {
        response.status(409).json({ message: 'An account already exists for that email.' });
        return;
    }

    users[email] = {
        passwordHash: await bcrypt.hash(password, 12),
        role: 'user'
    };
    writeUsers(users);
    startSession(response, email, 'user', 201);
}

function logout(request, response) {
    const token = getCookie(request, COOKIE_NAME);
    const session = getSessionUser(request);
    if (token && session) revokedSessions.set(token, session.expiresAt);
    const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
    response.setHeader('Set-Cookie', `${COOKIE_NAME}=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0${secure}`);
    response.json({ message: 'Logout successful.' });
}

function getSession(request, response) {
    const user = getSessionUser(request);
    if (!user) {
        response.status(401).json({ message: 'Authentication is required.' });
        return;
    }
    response.json({ email: user.email, role: user.role });
}

module.exports = {
    getSession,
    initializeAdmin,
    login,
    logout,
    register,
    requireAdmin
};
