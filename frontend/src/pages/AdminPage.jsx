import { useEffect, useState } from 'react';
import { createItem, deleteItem, fetchItems, updateItem } from '../api/items.js';
import { formatPrice } from '../components/ItemCard.jsx';
import Loader from '../components/Loader.jsx';
import SelectField from '../components/SelectField.jsx';
import Button from '../components/Button.jsx';

const emptyDraft = { title: '', description: '', price: '' };

function getErrorMessage(error) {
    return error.response?.data?.message || 'The cabin service could not complete that request.';
}

export default function AdminPage() {
    const [filters, setFilters] = useState({ q: '', sortBy: 'title', order: 'asc' });
    const [items, setItems] = useState([]);
    const [draft, setDraft] = useState(emptyDraft);
    const [editingId, setEditingId] = useState(null);
    const [refresh, setRefresh] = useState(0);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const controller = new AbortController();
        setLoading(true);
        fetchItems(filters, { signal: controller.signal })
            .then(setItems)
            .catch((error) => {
                if (error.code !== 'ERR_CANCELED') setMessage(getErrorMessage(error));
            })
            .finally(() => { if (!controller.signal.aborted) setLoading(false); });
        return () => controller.abort();
    }, [filters, refresh]);

    function updateFilter(event) {
        const { name, value } = event.target;
        setFilters((current) => ({ ...current, [name]: value }));
    }

    function updateDraft(event) {
        const { name, value } = event.target;
        setDraft((current) => ({ ...current, [name]: value }));
    }

    function editCabin(item) {
        setEditingId(item.id);
        setDraft({ title: item.title, description: item.description, price: String(item.price) });
        setMessage('');
    }

    function cancelEdit() {
        setEditingId(null);
        setDraft(emptyDraft);
    }

    async function saveCabin(event) {
        event.preventDefault();
        setSaving(true);
        setMessage('');
        const values = { ...draft, title: draft.title.trim(), description: draft.description.trim(), price: Number(draft.price) };
        try {
            if (editingId) await updateItem(editingId, values);
            else await createItem(values);
            cancelEdit();
            setMessage(editingId ? 'Cabin updated.' : 'Cabin created.');
            setRefresh((current) => current + 1);
        } catch (error) {
            setMessage(getErrorMessage(error));
        } finally {
            setSaving(false);
        }
    }

    async function removeCabin(id) {
        if (!window.confirm('Delete this cabin? This action cannot be undone.')) return;
        setMessage('');
        try {
            await deleteItem(id);
            setMessage('Cabin deleted.');
            setRefresh((current) => current + 1);
        } catch (error) {
            setMessage(getErrorMessage(error));
        }
    }

    const visibleTotal = items.reduce((sum, item) => sum + (Number(item.price) || 0), 0);
    const formTitle = editingId ? 'Edit cabin' : 'Create a cabin';

    return (
        <section className="main__catalog catalog" aria-labelledby="admin-title">
            <div className="catalog__inner">
                <div className="catalog__heading">
                    <div>
                        <p className="catalog__eyebrow">EcoCabins administration</p>
                        <h1 className="section__title" id="admin-title">Manage cabins</h1>
                    </div>
                    <p className="catalog__total">Visible total<strong>{formatPrice(visibleTotal)}</strong></p>
                </div>
                <div className="catalog__toolbar admin-toolbar">
                    <label className="catalog__field" htmlFor="admin-search">
                        <span className="catalog__label">Search cabins</span>
                        <input className="catalog__input" id="admin-search" name="q" type="search" value={filters.q} onChange={updateFilter} placeholder="Search by title or description" />
                    </label>
                    <SelectField label="Sort by" id="admin-sort" value={`${filters.sortBy}-${filters.order}`} onChange={(event) => {
                        const [sortBy, order] = event.target.value.split('-');
                        setFilters((current) => ({ ...current, sortBy, order }));
                    }}>
                        <option value="title-asc">Title, A to Z</option>
                        <option value="title-desc">Title, Z to A</option>
                        <option value="price-asc">Price, low to high</option>
                        <option value="price-desc">Price, high to low</option>
                    </SelectField>
                </div>
                {message && <p className="admin-message" role="status">{message}</p>}
                <div className="catalog__layout admin-layout">
                    <div className="catalog__list" aria-live="polite" aria-busy={loading}>
                        {loading ? <Loader label="Loading cabins..." /> : items.length ? items.map((item) => (
                            <article className="catalog__item" key={item.id}>
                                <div className="catalog__item-content">
                                    <h2 className="catalog__item-title">{item.title}</h2>
                                    <p className="catalog__item-description">{item.description}</p>
                                    <p className="catalog__item-price">{formatPrice(item.price)}</p>
                                </div>
                                <div className="catalog__item-actions">
                                    <button className="catalog__action" type="button" onClick={() => editCabin(item)}>Edit</button>
                                    <button className="catalog__action catalog__action--delete" type="button" onClick={() => removeCabin(item.id)}>Delete</button>
                                </div>
                            </article>
                        )) : <p className="catalog__status">No cabins match those filters.</p>}
                    </div>
                    <div className="catalog__forms">
                        <form className="catalog__form" onSubmit={saveCabin}>
                            <h2 className="catalog__form-title">{formTitle}</h2>
                            <label className="catalog__field" htmlFor="admin-title-input">
                                <span className="catalog__label">Title</span>
                                <input className="catalog__input" id="admin-title-input" name="title" type="text" required minLength="2" maxLength="80" value={draft.title} onChange={updateDraft} />
                            </label>
                            <label className="catalog__field" htmlFor="admin-description-input">
                                <span className="catalog__label">Description</span>
                                <textarea className="catalog__input catalog__textarea" id="admin-description-input" name="description" required minLength="5" maxLength="500" rows="3" value={draft.description} onChange={updateDraft} />
                            </label>
                            <label className="catalog__field" htmlFor="admin-price-input">
                                <span className="catalog__label">Price (EUR)</span>
                                <input className="catalog__input" id="admin-price-input" name="price" type="number" required min="0" max="10000000" step="0.01" value={draft.price} onChange={updateDraft} />
                            </label>
                            <div className="catalog__form-actions">
                                <Button className="catalog__submit" type="submit" disabled={saving}>{saving ? 'Saving...' : editingId ? 'Save changes' : 'Create cabin'}</Button>
                                {editingId && <button className="catalog__cancel" type="button" onClick={cancelEdit}>Cancel</button>}
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}