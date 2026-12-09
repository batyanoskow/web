const itemStore = require('../data/items');

function validateItem(body) {
    const errors = [];

    if (typeof body.title !== 'string' || body.title.trim().length < 2 || body.title.trim().length > 80) {
        errors.push('Title must be between 2 and 80 characters.');
    }
    if (typeof body.description !== 'string' || body.description.trim().length < 5 || body.description.trim().length > 500) {
        errors.push('Description must be between 5 and 500 characters.');
    }
    if (!Number.isFinite(Number(body.price)) || Number(body.price) < 0 || Number(body.price) > 10000000) {
        errors.push('Price must be a number between 0 and 10000000.');
    }

    return errors;
}

function sendValidationErrors(response, body) {
    const errors = validateItem(body ?? {});
    if (errors.length === 0) return false;

    response.status(400).json({ message: errors.join(' ') });
    return true;
}

function getItems(request, response) {
    const { q = '', minPrice, maxPrice, sortBy = 'title', order = 'asc', limit } = request.query;
    const query = String(q).trim().toLocaleLowerCase();
    const minimum = Number(minPrice);
    const maximum = Number(maxPrice);
    const direction = order === 'desc' ? -1 : 1;
    let items = itemStore.getAll().filter((item) => {
        const matchesText = !query || `${item.title} ${item.description}`.toLocaleLowerCase().includes(query);
        const price = Number(item.price);
        const matchesMinimum = minPrice === undefined || !Number.isFinite(minimum) || price >= minimum;
        const matchesMaximum = maxPrice === undefined || !Number.isFinite(maximum) || price <= maximum;
        return matchesText && matchesMinimum && matchesMaximum;
    });

    items = [...items].sort((first, second) => {
        if (sortBy === 'price') return (Number(first.price) - Number(second.price)) * direction;
        return String(first.title).localeCompare(String(second.title), undefined, { sensitivity: 'base' }) * direction;
    });

    const requestedLimit = Number(limit);
    if (Number.isInteger(requestedLimit) && requestedLimit > 0) items = items.slice(0, requestedLimit);
    response.json(items);
}

function createItem(request, response) {
    if (sendValidationErrors(response, request.body)) return;

    const item = itemStore.create(request.body);
    response.status(201).json(item);
}

function updateItem(request, response) {
    if (sendValidationErrors(response, request.body)) return;

    const item = itemStore.update(request.params.id, request.body);
    if (!item) {
        response.status(404).json({ message: 'Item not found.' });
        return;
    }

    response.json(item);
}

function deleteItem(request, response) {
    const deleted = itemStore.remove(request.params.id);
    if (!deleted) {
        response.status(404).json({ message: 'Item not found.' });
        return;
    }

    response.status(204).end();
}

module.exports = {
    getItems,
    createItem,
    updateItem,
    deleteItem
};