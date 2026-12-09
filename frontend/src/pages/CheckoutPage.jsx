import { Form, Formik } from 'formik';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
import FormError from '../components/FormError.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const checkoutSchema = Yup.object({
    firstName: Yup.string().trim().min(2, 'Use at least 2 characters.').required('First name is required.'),
    lastName: Yup.string().trim().min(2, 'Use at least 2 characters.').required('Last name is required.'),
    email: Yup.string().email('Enter a valid email address.').required('Email is required.'),
    phone: Yup.string().matches(/^\+?[0-9\s()-]{7,20}$/, 'Enter a valid phone number, including area code.').required('Phone number is required.'),
    address: Yup.string().trim().min(5, 'Enter a complete street address.').required('Street address is required.'),
    city: Yup.string().trim().min(2, 'Enter a valid city.').required('City is required.'),
    postalCode: Yup.string().matches(/^[A-Za-z0-9][A-Za-z0-9 -]{2,9}$/, 'Use 3 to 10 letters, numbers, or spaces.').required('Postal code is required.')
});

const fields = [
    ['firstName', 'First name', 'text', 'given-name'],
    ['lastName', 'Last name', 'text', 'family-name'],
    ['email', 'Email address', 'email', 'email'],
    ['phone', 'Phone number', 'tel', 'tel'],
    ['address', 'Street address', 'text', 'street-address'],
    ['city', 'City', 'text', 'address-level2'],
    ['postalCode', 'Postal code', 'text', 'postal-code']
];

export default function CheckoutPage() {
    const navigate = useNavigate();
    const { email } = useAuth();

    return (
        <section className="catalog checkout-page">
            <div className="catalog__inner checkout-layout">
                <div>
                    <p className="catalog__eyebrow">Almost home</p>
                    <h1 className="section__title">Checkout</h1>
                    <p className="checkout-intro">Add your contact and delivery details to complete your order.</p>
                    <Formik
                        initialValues={{ firstName: '', lastName: '', email, phone: '', address: '', city: '', postalCode: '' }}
                        validationSchema={checkoutSchema}
                        onSubmit={(values) => navigate('/success', { replace: true, state: { customer: values } })}
                    >
                        {({ getFieldProps, isSubmitting }) => (
                            <Form className="checkout-form" noValidate>
                                {fields.map(([name, label, type, autocomplete]) => (
                                    <label className="catalog__field" htmlFor={name} key={name}>
                                        <span className="catalog__label">{label}</span>
                                        <input className="catalog__input" id={name} type={type} autoComplete={autocomplete} {...getFieldProps(name)} />
                                        <FormError name={name} />
                                    </label>
                                ))}
                                <button className="btn btn--primary catalog__submit" type="submit" disabled={isSubmitting}>Place order</button>
                            </Form>
                        )}
                    </Formik>
                </div>
                <p className="checkout-note">Your details are used only to prepare this demo order.</p>
            </div>
        </section>
    );
}