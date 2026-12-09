import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { formatPrice } from '../components/ItemCard.jsx';
import { removeFromCart, setCartQuantity } from '../store/cartActions.js';

export default function CartPage() {
    const items = useSelector((state) => state.items);
    const dispatch = useDispatch();
    const total = items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);

    return (
        <section className="catalog cart-page">
            <div className="catalog__inner">
                <p className="catalog__eyebrow">Your selection</p>
                <h1 className="section__title">Shopping cart</h1>
                {items.length === 0 ? (
                    <div className="empty-state"><p className="catalog__status">Your cart is waiting for its first cabin.</p><Link className="btn btn--outline" to="/catalog">Browse cabins</Link></div>
                ) : (
                    <>
                        <div className="cart-list">
                            {items.map((item) => (
                                <article className="catalog__item cart-row" key={item.id}>
                                    <div className="catalog__item-content">
                                        <h2 className="catalog__item-title">{item.title}</h2>
                                        <p className="catalog__item-description">{formatPrice(item.price)} each</p>
                                        <p className="catalog__item-price">Subtotal: {formatPrice(item.price * item.quantity)}</p>
                                    </div>
                                    <div className="cart-row__controls">
                                        <label className="catalog__field">
                                            <span className="catalog__label">Quantity</span>
                                            <input className="catalog__input quantity-input" type="number" min="1" value={item.quantity} onChange={(event) => dispatch(setCartQuantity(item.id, Number(event.target.value) || 1))} />
                                        </label>
                                        <button className="catalog__action catalog__action--delete" type="button" onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
                                    </div>
                                </article>
                            ))}
                        </div>
                        <div className="cart-summary">
                            <p className="catalog__total">Cart total<strong>{formatPrice(total)}</strong></p>
                            <Link className="btn btn--primary catalog__submit" to="/checkout">Continue to checkout</Link>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}