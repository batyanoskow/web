import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { fetchItems } from '../api/items.js';
import { formatPrice } from '../components/ItemCard.jsx';
import Loader from '../components/Loader.jsx';
import { addToCart } from '../store/cartActions.js';

export default function ItemPage() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let active = true;
        setLoading(true);
        fetchItems()
            .then((items) => {
                const match = items.find((entry) => String(entry.id) === id);
                if (active) {
                    setItem(match || null);
                    if (!match) setError('This cabin could not be found.');
                }
            })
            .catch(() => { if (active) setError('Cabin details could not be loaded.'); })
            .finally(() => { if (active) setLoading(false); });
        return () => { active = false; };
    }, [id]);

    if (loading) return <section className="catalog item-page"><div className="catalog__inner"><Loader /></div></section>;
    if (error || !item) return <section className="catalog item-page"><div className="catalog__inner"><p className="catalog__status" role="alert">{error || 'This cabin could not be found.'}</p><Link className="catalog__action" to="/catalog">Back to collection</Link></div></section>;

    return (
        <section className="catalog item-page">
            <div className="catalog__inner item-detail">
                <Link className="catalog__action" to="/catalog">← All cabins</Link>
                <p className="catalog__eyebrow">A considered place to call your own</p>
                <h1 className="section__title">{item.title}</h1>
                <p className="item-detail__description">{item.description}</p>
                <p className="item-detail__price">{formatPrice(item.price)}</p>
                <button className="btn btn--primary catalog__submit" type="button" onClick={() => dispatch(addToCart(item))}>Add to cart</button>
            </div>
        </section>
    );
}