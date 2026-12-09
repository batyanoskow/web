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
    response.json(itemStore.getAll());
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
