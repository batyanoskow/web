import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchItems } from '../api/items.js';
import Button from './Button.jsx';
import ItemCard from './ItemCard.jsx';
import Loader from './Loader.jsx';

export default function FeaturedItems() {
    const [items, setItems] = useState([]);
    const [visibleCount, setVisibleCount] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let active = true;
        fetchItems()
            .then((result) => { if (active) setItems(result); })
            .catch(() => { if (active) setError('Cabins could not be loaded. Please try again later.'); })
            .finally(() => { if (active) setLoading(false); });
        return () => { active = false; };
    }, []);

    return (
        <section className="catalog home-catalog" id="catalog">
            <div className="catalog__inner">
                <div className="catalog__heading">
                    <div>
                        <p className="catalog__eyebrow">EcoCabins collection</p>
                        <h2 className="section__title" id="catalog-title">Find your place</h2>
                    </div>
                    <Link className="catalog__action" to="/catalog">View full collection</Link>
                </div>
                {loading ? <Loader /> : error ? <p className="catalog__status" role="alert">{error}</p> : (
                    <>
                        <div className="featured-list">
                            {items.slice(0, visibleCount).map((item) => <ItemCard item={item} key={item.id} />)}
                        </div>
                        {items.length > visibleCount && (
                            <Button className="btn--outline view-more" onClick={() => setVisibleCount((count) => count + 2)}>
                                View more cabins
                            </Button>
                        )}
                    </>
                )}
            </div>
        </section>
    );
}