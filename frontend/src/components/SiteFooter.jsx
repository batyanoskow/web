import logo from '../img/Logo.png';

export default function SiteFooter() {
    return (
        <footer className="footer">
            <div className="footer__inner">
                <a className="footer__email" href="mailto:info@eco-cabins.com">info@eco-cabins.com</a>
                <a className="footer__logo" href="#" aria-label="EcoCabins home">
                    <img src={logo} alt="EcoCabins" className="footer__logo-img" />
                </a>
                <nav className="footer__links" aria-label="Footer navigation">
                    <a className="footer__link" href="#catalog">Cabin collection</a>
                </nav>
            </div>
        </footer>
    );
}
