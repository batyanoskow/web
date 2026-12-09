import client from './client.js';

export async function fetchItems(params = {}, options = {}) {
    const query = Object.fromEntries(Object.entries(params).filter(([, value]) => value !== '' && value !== undefined && value !== null));
    const response = await client.get('/items', { params: query, signal: options.signal });
    return response.data;
}

export async function createItem(values) {
    const response = await client.post('/items', values);
    return response.data;
}

export async function updateItem(id, values) {
    const response = await client.put(`/items/${encodeURIComponent(id)}`, values);
    return response.data;
}

export async function deleteItem(id) {
    await client.delete(`/items/${encodeURIComponent(id)}`);
}