import { Link } from 'react-router-dom';
import items from '../data/items.js';
import Button from './Button.jsx';
import ItemCard from './ItemCard.jsx';

export default function FeaturedItems() {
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
                <div className="featured-list">
                    {items.slice(0, 1).map((item) => <ItemCard item={item} key={item.id} />)}
                </div>
                {items.length > 1 && (
                    <Button className="btn--outline view-more">
                        View more cabins
                    </Button>
                )}
            </div>
        </section>
    );
}
