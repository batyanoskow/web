import { useEffect, useState } from 'react';
import { fetchItems } from '../api/items.js';
import ItemCard, { formatPrice } from '../components/ItemCard.jsx';
import Loader from '../components/Loader.jsx';
import SelectField from '../components/SelectField.jsx';

export default function CatalogPage() {
    const [filters, setFilters] = useState({ q: '', minPrice: '', maxPrice: '', sortBy: 'title', order: 'asc' });
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const controller = new AbortController();
        setLoading(true);
        setError('');
        fetchItems(filters, { signal: controller.signal })
            .then(setItems)
            .catch((requestError) => {
                if (requestError.code !== 'ERR_CANCELED') setError('Cabins could not be loaded. Please try again later.');
            })
            .finally(() => { if (!controller.signal.aborted) setLoading(false); });
        return () => controller.abort();
    }, [filters]);

    function updateFilter(event) {
        const { name, value } = event.target;
        setFilters((current) => ({ ...current, [name]: value }));
    }

    const total = items.reduce((sum, item) => sum + (Number(item.price) || 0), 0);

    return (
        <section className="main__catalog catalog" aria-labelledby="catalog-title">
            <div className="catalog__inner">
                <div className="catalog__heading">
                    <div>
                        <p className="catalog__eyebrow">EcoCabins collection</p>
                        <h1 className="section__title" id="catalog-title">Explore the cabins</h1>
                    </div>
                    <p className="catalog__total">Visible total: <strong>{formatPrice(total)}</strong></p>
                </div>
                <div className="catalog__toolbar catalog__filters">
                    <label className="catalog__field" htmlFor="catalog-search">
                        <span className="catalog__label">Search cabins</span>
                        <input className="catalog__input" id="catalog-search" name="q" type="search" value={filters.q} onChange={updateFilter} placeholder="Search by name or description" />
                    </label>
                    <label className="catalog__field" htmlFor="min-price">
                        <span className="catalog__label">Minimum price</span>
                        <input className="catalog__input" id="min-price" name="minPrice" type="number" min="0" value={filters.minPrice} onChange={updateFilter} placeholder="No minimum" />
                    </label>
                    <label className="catalog__field" htmlFor="max-price">
                        <span className="catalog__label">Maximum price</span>
                        <input className="catalog__input" id="max-price" name="maxPrice" type="number" min="0" value={filters.maxPrice} onChange={updateFilter} placeholder="No maximum" />
                    </label>
                    <SelectField label="Sort by" id="catalog-sort" name="sort" value={`${filters.sortBy}-${filters.order}`} onChange={(event) => {
                        const [sortBy, order] = event.target.value.split('-');
                        setFilters((current) => ({ ...current, sortBy, order }));
                    }}>
                        <option value="title-asc">Name, A to Z</option>
                        <option value="title-desc">Name, Z to A</option>
                        <option value="price-asc">Price, low to high</option>
                        <option value="price-desc">Price, high to low</option>
                    </SelectField>
                </div>
                <div className="catalog__list" aria-live="polite" aria-busy={loading}>
                    {loading ? <Loader /> : error ? <p className="catalog__status" role="alert">{error}</p> : items.length ? items.map((item) => <ItemCard item={item} key={item.id} />) : <p className="catalog__status">No cabins match those filters.</p>}
                </div>
            </div>
        </section>
    );
}