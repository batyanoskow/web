import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import logo from '../img/Logo.png';
import { useAuth } from '../context/AuthContext.jsx';

export default function SiteHeader() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(() => window.scrollY > 24);
    const cart = useSelector((state) => state.items);
    const { email, isAdmin, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const isHomePage = location.pathname === '/';
    const itemCount = cart.reduce((total, item) => total + item.quantity, 0);

    useEffect(() => {
        function updateScrollState() {
            setIsScrolled(window.scrollY > 24);
        }

        window.addEventListener('scroll', updateScrollState, { passive: true });
        return () => window.removeEventListener('scroll', updateScrollState);
    }, []);

    async function handleLogout() {
        try {
            await logout();
        } catch {
            return;
        } finally {
            navigate('/login', { replace: true });
        }
    }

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
                        <NavLink
                            className="header__cart-link"
                            to="/cart"
                            onClick={closeMenu}
                            aria-label={`Cart, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}
                        >
                            <svg className="header__cart-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                <path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 1.9-1.4L22 8H6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                                <circle cx="10" cy="20" r="1.3" fill="currentColor" />
                                <circle cx="18" cy="20" r="1.3" fill="currentColor" />
                            </svg>
                            <span className="header__cart-count" aria-hidden="true">{itemCount}</span>
                        </NavLink>
                    </div>
                    <div className="header__actions">
                        {isAdmin && <NavLink className="header__nav-link" to="/admin" onClick={closeMenu}>Admin</NavLink>}
                        <span className="header__account" title={email}>{email}</span>
                        <button className="btn btn--primary header__logout" type="button" onClick={handleLogout}>Log out</button>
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
