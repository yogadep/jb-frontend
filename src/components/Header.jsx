import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useMotionValueEvent, useScroll } from 'motion/react';
import { ChevronDown, LayoutDashboard, LogIn, LogOut } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage.js';
import { logout } from '../redux/features/auth/authSlice';
import CatalogBlades from './CatalogBlades';
import { Go, GoNav } from './Go';
import LanguageSwitch from './LanguageSwitch';
import Logo from './Logo';
import Menu from './Menu';

// Halaman yang dibuka dengan foto layar penuh: kepala halamannya menumpang di atas foto
const OVER_PHOTO = ['/', '/company', '/about-us', '/contact-us'];

const linkClass = ({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`;
const iconClass = 'grid size-11 place-items-center hover:bg-white hover:text-ink';

const Header = () => {
    const { t } = useLanguage();
    const dispatch = useDispatch();
    const { admin, user } = useSelector((state) => state.auth);
    const { pathname } = useLocation();
    const { scrollY } = useScroll();
    const [atTop, setAtTop] = useState(true);
    const [hidden, setHidden] = useState(false);
    const [catalogs, setCatalogs] = useState(false);
    const leaveTimer = useRef(null);
    const hovering = useRef(false);

    // Menyingkir saat digulir ke bawah, kembali saat digulir ke atas
    useMotionValueEvent(scrollY, 'change', (y) => {
        const moved = y - (scrollY.getPrevious() ?? 0);
        setAtTop(y < 40);
        if (Math.abs(moved) > 3) setHidden(moved > 0 && y > 160);
        if (Math.abs(moved) > 30) setCatalogs(false);
    });

    useLayoutEffect(() => {
        setHidden(false);
        setCatalogs(false);
    }, [pathname]);

    useEffect(() => {
        if (!catalogs) return undefined;
        const onKeyDown = (e) => { if (e.key === 'Escape') setCatalogs(false); };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [catalogs]);

    const overPhoto = OVER_PHOTO.includes(pathname) && atTop && !catalogs;
    const hoverCatalogs = {
        onPointerEnter: (e) => {
            if (e.pointerType !== 'mouse') return;
            clearTimeout(leaveTimer.current);
            hovering.current = true;
            setCatalogs(true);
        },
        onPointerLeave: (e) => {
            if (e.pointerType !== 'mouse') return;
            hovering.current = false;
            leaveTimer.current = setTimeout(() => setCatalogs(false), 180);
        },
    };

    return (
        <header
            className="site-header fixed inset-x-0 top-0 z-40 text-white transition-transform duration-500 ease-out focus-within:translate-y-0"
            style={{ transform: hidden && !catalogs ? 'translateY(-101%)' : undefined }}
        >
            <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-36 bg-gradient-to-b from-black/65 to-transparent transition-opacity duration-500 ${overPhoto ? '' : 'opacity-0'}`} />
            <div aria-hidden="true" className={`absolute inset-0 -z-10 bg-ink transition-opacity duration-500 ${overPhoto ? 'opacity-0' : ''}`} />
            <div className="page flex h-[var(--header)] items-center gap-3">
                <Go to="/" aria-label={`JIBO UNLIMITED, ${t('nav.home')}`} className="mr-auto">
                    <Logo className="h-7 sm:h-8 lg:h-9" />
                </Go>

                <nav aria-label={t('nav.label')} className="hidden items-center gap-4 lg:flex xl:gap-7">
                    <GoNav to="/" end className={linkClass}>{t('nav.home')}</GoNav>
                    <div {...hoverCatalogs}>
                        <button
                            type="button"
                            aria-expanded={catalogs}
                            aria-controls="catalog-menu"
                            // Kursor yang lewat sudah membuka menunya, jadi klik mouse tidak boleh menutupnya lagi
                            onClick={() => setCatalogs((open) => hovering.current || !open)}
                            className={`nav-link flex items-center gap-1 ${pathname.startsWith('/products') ? 'is-active' : ''}`}
                        >
                            {t('nav.product')}
                            <ChevronDown size={18} aria-hidden="true" className={`transition-transform duration-500 ${catalogs ? 'rotate-180' : ''}`} />
                        </button>
                    </div>
                    <GoNav to="/about-us" className={linkClass}>{t('nav.about')}</GoNav>
                    <GoNav to="/company" className={linkClass}>{t('nav.company')}</GoNav>
                    <GoNav to="/contact-us" className={linkClass}>{t('nav.contact')}</GoNav>
                </nav>

                <LanguageSwitch className="xl:ml-5" />

                <div className="hidden lg:flex">
                    {admin && (
                        <Go to="/dashboard" aria-label={t('nav.dashboard')} title={t('nav.dashboard')} className={iconClass}>
                            <LayoutDashboard size={20} aria-hidden="true" />
                        </Go>
                    )}
                    {admin || user ? (
                        <button type="button" onClick={() => dispatch(logout())} aria-label={t('nav.logout')} title={t('nav.logout')} className={iconClass}>
                            <LogOut size={20} aria-hidden="true" />
                        </button>
                    ) : (
                        <Go to="/login" aria-label={t('nav.login')} title={t('nav.login')} className={iconClass}>
                            <LogIn size={20} aria-hidden="true" />
                        </Go>
                    )}
                </div>

                <Menu />
            </div>

            <div id="catalog-menu" className="catalog-menu hidden lg:block" data-open={catalogs} inert={catalogs ? undefined : ''} {...hoverCatalogs}>
                <div className="catalog-panel">
                    <div className="page flex items-baseline justify-between pb-4 pt-2">
                        <Go to="/products" className="link">{t('category.all')}</Go>
                        <Go to="/products/product" className="link">{t('catalog.product')}</Go>
                    </div>
                    {catalogs && <CatalogBlades compact />}
                    <div className="h-6" />
                </div>
            </div>
        </header>
    );
};

export default Header;
