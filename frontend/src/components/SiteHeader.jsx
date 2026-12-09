import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import logo from '../img/Logo.png';

export default function SiteHeader() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(() => window.scrollY > 24);
    const location = useLocation();
    const isHomePage = location.pathname === '/';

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
        <header className={`header${!isHomePage ? ' header--solid' : ''}${isScrolled ? ' header--scrolled' : ''}`}>
            <div className="header__inner">
                <Link className="header__logo" to="/" aria-label="EcoCabins home" onClick={closeMenu}>
                    <img src={logo} alt="EcoCabins" className="header__logo-img" />
                </Link>
                <nav className={`header__nav${menuOpen ? ' header__nav--open' : ''}`} aria-label="Main navigation">
                    <div className="header__center-links">
                        <NavLink className="header__nav-link" to="/catalog" onClick={closeMenu}>Models</NavLink>
                    </div>
                    <div className="header__actions">
                        <NavLink className="header__nav-link" to="/admin" onClick={closeMenu}>Admin</NavLink>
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
