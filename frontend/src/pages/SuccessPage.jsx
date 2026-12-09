import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { clearCart } from '../store/cartActions.js';

export default function SuccessPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const customer = location.state?.customer;

    useEffect(() => {
        if (!customer) {
            navigate('/', { replace: true });
            return;
        }
        dispatch(clearCart());
    }, [customer, dispatch, navigate]);

    if (!customer) return null;

    return (
        <section className="catalog success-page">
            <div className="catalog__inner success-content">
                <p className="catalog__eyebrow">Order received</p>
                <h1 className="section__title">Thank you, {customer.firstName}.</h1>
                <p className="catalog__status">Your EcoCabins request is confirmed. A summary will be sent to {customer.email}.</p>
                <Link className="btn btn--primary" to="/catalog">Return to the collection</Link>
            </div>
        </section>
    );
}