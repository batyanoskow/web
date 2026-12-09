import { Link, useParams } from 'react-router-dom';
import { useItems } from '../context/ItemsContext.jsx';
import { formatPrice } from '../components/ItemCard.jsx';

export default function ItemPage() {
    const { id } = useParams();
    const item = useItems().find((entry) => String(entry.id) === id);

    if (!item) return <section className="catalog item-page"><div className="catalog__inner"><p className="catalog__status" role="alert">This cabin could not be found.</p><Link className="catalog__action" to="/catalog">Back to collection</Link></div></section>;

    return (
        <section className="catalog item-page">
            <div className="catalog__inner item-detail">
                <Link className="catalog__action" to="/catalog">← All cabins</Link>
                <p className="catalog__eyebrow">A considered place to call your own</p>
                <h1 className="section__title">{item.title}</h1>
                <p className="item-detail__description">{item.description}</p>
                <p className="item-detail__price">{formatPrice(item.price)}</p>
            </div>
        </section>
    );
}
