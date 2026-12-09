import SiteFooter from './SiteFooter.jsx';
import SiteHeader from './SiteHeader.jsx';

export default function SiteLayout({ children }) {
    return (
        <div className="wrapper">
            <SiteHeader />
            <main className="main">{children}</main>
            <SiteFooter />
        </div>
    );
}