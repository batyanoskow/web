import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import Button from './Button.jsx';
import { addToCart } from '../store/cartActions.js';

export function formatPrice(value) {
    return new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' })
        .format(Number(value) || 0);
}

export default function ItemCard({ item }) {
    const dispatch = useDispatch();

    return (
        <article className="catalog__item item-card">
            <div className="catalog__item-content">
                <p className="catalog__eyebrow">EcoCabins collection</p>
                <h2 className="catalog__item-title">{item.title}</h2>
                <p className="catalog__item-description">{item.description}</p>
                <p className="catalog__item-price">{formatPrice(item.price)}</p>
            </div>
            <div className="item-card__actions">
                <Link className="catalog__action" to={`/items/${item.id}`}>View more</Link>
                <Button className="catalog__action" onClick={() => dispatch(addToCart(item))}>Add to cart</Button>
            </div>
        </article>
    );
}