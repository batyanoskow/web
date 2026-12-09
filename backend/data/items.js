const { randomUUID } = require('node:crypto');

const items = [
    {
        id: randomUUID(),
        title: 'EcoCabin One',
        description: 'A compact, low-impact cabin made with sustainably sourced wood.',
        price: 45900
    },
    {
        id: randomUUID(),
        title: 'EcoCabin Family',
        description: 'A bright family retreat with efficient insulation and natural materials.',
        price: 68900
    }
];

function getAll() {
    return items;
}

function create(values) {
    const item = {
        id: randomUUID(),
        title: values.title.trim(),
        description: values.description.trim(),
        price: Number(values.price)
    };
    items.push(item);
    return item;
}

function update(id, values) {
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) return null;

    items[index] = {
        ...items[index],
        title: values.title.trim(),
        description: values.description.trim(),
        price: Number(values.price)
    };
    return items[index];
}

function remove(id) {
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) return false;
    items.splice(index, 1);
    return true;
}

module.exports = {
    getAll,
    create,
    update,
    remove
};