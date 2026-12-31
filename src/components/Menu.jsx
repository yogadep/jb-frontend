import { useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { X } from 'lucide-react';
import { CATALOGS, categoryPath } from '../data/categories.js';
import { INSTAGRAM, STUDIO_PHONE } from '../data/contact.js';
import { PHOTOS } from '../data/photos.js';
import { useLanguage } from '../i18n/useLanguage.js';
import { logout } from '../redux/features/auth/authSlice';
import { waLink } from '../utility/whatsapp.js';
import Blades from './motion/Blades';
import { Go, GoNav } from './Go';
import Logo from './Logo';

const LINKS = [
    { to: '/', key: 'nav.home', photo: PHOTOS.akad },
    { to: '/products', key: 'nav.product', photo: PHOTOS.pasangan },
    { to: '/about-us', key: 'nav.about', photo: PHOTOS.pelaminan },
    { to: '/company', key: 'nav.company', photo: PHOTOS.craft1 },
    { to: '/contact-us', key: 'nav.contact', photo: PHOTOS.bukit },
];
const DOORS = 5;

// Menu layar penuh untuk ponsel dan tablet. Tirai hitamnya menutup dan membuka lewat bilah miring.
const Menu = () => {
    const { t } = useLanguage();
    const dispatch = useDispatch();
    const { pathname } = useLocation();
    const { admin, user } = useSelector((state) => state.auth);
    const ref = useRef(null);
    const [state, setState] = useState('closed');
    const current = LINKS.find(({ to }) => (to === '/' ? pathname === '/' : pathname.startsWith(to))) ?? LINKS[0];
    const [photo, setPhoto] = useState(current.photo);

    useLayoutEffect(() => {
        ref.current.close();
    }, [pathname]);

    const open = () => {
        setPhoto(current.photo);
        setState('open');
        ref.current.showModal();
    };
    const close = () => setState('closing');

    return (
        <>
            <button type="button" onClick={open} aria-label={t('nav.openMenu')} aria-expanded={state === 'open'} className="group -mr-3 flex h-11 items-center gap-3 px-3 font-semibold lg:hidden">
                <span className="max-[359px]:hidden">{t('nav.menu')}</span>
                <span aria-hidden="true" className="grid gap-1.5">
                    <span className="h-0.5 w-6 bg-current" />
                    <span className="h-0.5 w-6 -translate-x-1.5 bg-current transition-transform duration-500 ease-wipe group-hover:translate-x-0" />
                </span>
            </button>

            <dialog
                ref={ref}
                data-state={state}
                aria-label={t('nav.label')}
                onCancel={(e) => { e.preventDefault(); close(); }}
                onClose={() => setState('closed')}
                className="menu m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-transparent p-0 text-white"
            >
                <div aria-hidden="true" className="blades" style={{ '--n': DOORS }}>
                    {Array.from({ length: DOORS }, (_, i) => (
                        <div key={i} className="blade" style={{ '--i': i, '--d': i % 2 ? -1 : 1 }}>
                            <div className="door bg-ink" onAnimationEnd={(e) => { if (e.animationName === 'door-out' && i === DOORS - 1) ref.current.close(); }} />
                        </div>
                    ))}
                </div>

                <div className="menu-content relative flex h-full flex-col overflow-y-auto">
                    <div className="menu-photo hidden sm:block">
                        {state !== 'closed' && <Blades photo={photo} sizes="80vw" count={4} />}
                    </div>
                    <div className="page relative flex h-[var(--header)] shrink-0 items-center justify-between">
                        <Logo className="h-7 sm:h-8" />
                        <button type="button" autoFocus onClick={close} aria-label={t('nav.closeMenu')} className="-mr-2 grid size-11 place-items-center transition-transform duration-500 hover:rotate-90">
                            <X size={30} aria-hidden="true" />
                        </button>
                    </div>

                    <nav className="page relative mt-6 flex-1 sm:mt-10">
                        <ul>
                            {LINKS.map(({ to, key, photo: next }, i) => (
                                <li key={to} style={{ '--i': i }} className="menu-item" onPointerEnter={() => setPhoto(next)} onFocus={() => setPhoto(next)}>
                                    <GoNav to={to} end={to === '/'} className={({ isActive }) => `menu-link ${isActive ? 'is-active' : ''}`}>
                                        {t(key)}
                                    </GoNav>
                                    {to === '/products' && (
                                        <ul className="mb-3 mt-1 flex max-w-md flex-wrap gap-x-5 gap-y-1 text-lg text-white/80">
                                            {CATALOGS.map(({ value, cover }) => (
                                                <li key={value} onPointerEnter={(e) => { e.stopPropagation(); setPhoto(cover); }}>
                                                    <Go to={categoryPath(value)} onFocus={(e) => { e.stopPropagation(); setPhoto(cover); }} className="inline-block py-1 hover:text-white hover:underline">
                                                        {t(`category.${value}`)}
                                                    </Go>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="menu-item page relative flex flex-wrap items-center gap-x-7 py-7 sm:flex-col sm:items-start" style={{ '--i': LINKS.length }}>
                        <a href={waLink(STUDIO_PHONE, t('wa.price'))} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2.5 font-semibold hover:underline">
                            <FaWhatsapp aria-hidden="true" className="text-xl" /> {STUDIO_PHONE}
                        </a>
                        <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2.5 font-semibold hover:underline">
                            <FaInstagram aria-hidden="true" className="text-xl" /> jibounlimited
                        </a>
                        {admin && <Go to="/dashboard" className="inline-flex min-h-11 items-center font-semibold hover:underline">{t('nav.dashboard')}</Go>}
                        {admin || user ? (
                            <button type="button" onClick={() => { dispatch(logout()); close(); }} className="min-h-11 font-semibold hover:underline">{t('nav.logout')}</button>
                        ) : (
                            <Go to="/login" className="inline-flex min-h-11 items-center font-semibold hover:underline">{t('nav.login')}</Go>
                        )}
                    </div>
                </div>
            </dialog>
        </>
    );
};

export default Menu;
