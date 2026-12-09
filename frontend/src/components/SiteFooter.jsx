import { Link } from 'react-router-dom';
import logo from '../img/Logo.png';

export default function SiteFooter() {
    return (
        <footer className="footer">
            <div className="footer__inner">
                <a className="footer__email" href="mailto:info@eco-cabins.com">info@eco-cabins.com</a>
                <Link className="footer__logo" to="/" aria-label="EcoCabins home">
                    <img src={logo} alt="EcoCabins" className="footer__logo-img" />
                </Link>
                <nav className="footer__links" aria-label="Footer navigation">
                    <Link className="footer__link" to="/catalog">Cabin collection</Link>
                    <Link className="footer__link" to="/cart">Your cart</Link>
                </nav>
            </div>
        </footer>
    );
}
