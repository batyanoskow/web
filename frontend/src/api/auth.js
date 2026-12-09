import client from './client.js';

export async function login(email, password) {
    const response = await client.post('/auth/login', { email, password });
    return response.data;
}

export async function register(email, password) {
    const response = await client.post('/auth/register', { email, password });
    return response.data;
}

export async function getSession() {
    const response = await client.get('/auth/session');
    return response.data;
}

export async function logout() {
    await client.post('/auth/logout');
}