import { useEffect, useState } from 'react';
import logo from '../img/Logo.png';

export default function SiteHeader() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(() => window.scrollY > 24);

    useEffect(() => {
        function updateScrollState() {
            setIsScrolled(window.scrollY > 24);
        }

        window.addEventListener('scroll', updateScrollState, { passive: true });
        return () => window.removeEventListener('scroll', updateScrollState);
    }, []);

    function closeMenu() {
        setMenuOpen(false);
    }

    return (
        <header className={`header${isScrolled ? ' header--scrolled' : ''}`}>
            <div className="header__inner">
                <a className="header__logo" href="#" aria-label="EcoCabins home" onClick={closeMenu}>
                    <img src={logo} alt="EcoCabins" className="header__logo-img" />
                </a>
                <nav className={`header__nav${menuOpen ? ' header__nav--open' : ''}`} aria-label="Main navigation">
                    <div className="header__center-links">
                        <a className="header__nav-link" href="#catalog" onClick={closeMenu}>Models</a>
                    </div>
                </nav>
                <button
                    className="header__menu-toggle"
                    type="button"
                    aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    <span className="header__menu-line" />
                    <span className="header__menu-line" />
                    <span className="header__menu-line" />
                </button>
            </div>
        </header>
    );
}
