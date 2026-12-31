import { Suspense } from 'react';
import { useDispatch } from 'react-redux';
import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router-dom';
import { FileText, Images, LayoutDashboard, LogOut, Users } from 'lucide-react';
import LanguageSwitch from '../../components/LanguageSwitch';
import Logo from '../../components/Logo';
import { useLanguage, usePageTitle } from '../../i18n/useLanguage.js';
import { logout } from '../../redux/features/auth/authSlice';

const LINKS = [
    { to: '/dashboard', key: 'admin.overview', icon: LayoutDashboard },
    { to: '/dashboard/product-manage', key: 'admin.products', icon: Images },
    { to: '/dashboard/post-manage', key: 'admin.posts', icon: FileText },
    { to: '/dashboard/manage-user', key: 'admin.accounts', icon: Users },
];

const AdminLayout = () => {
    const { t } = useLanguage();
    const dispatch = useDispatch();
    usePageTitle('Dashboard');

    return (
        <div className="min-h-dvh bg-white lg:grid lg:grid-cols-[16rem_1fr]">
            <header className="bg-ink text-white lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col">
                <div className="flex items-center justify-between gap-4 px-5 py-4 lg:flex-col lg:items-start lg:gap-6 lg:px-6 lg:py-8">
                    <Link to="/" aria-label={t('admin.viewSite')}><Logo className="h-8 lg:h-10" /></Link>
                    <LanguageSwitch />
                </div>
                <nav aria-label={t('admin.nav')} className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-1 lg:flex-col lg:pb-6">
                    {LINKS.map(({ to, key, icon: Icon }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={to === '/dashboard'}
                            className={({ isActive }) => `flex shrink-0 items-center gap-3 px-3 py-2.5 font-semibold ${isActive ? 'bg-white text-ink' : 'hover:bg-white/15'}`}
                        >
                            <Icon size={20} aria-hidden="true" /> {t(key)}
                        </NavLink>
                    ))}
                    <button type="button" onClick={() => dispatch(logout())} className="flex shrink-0 items-center gap-3 px-3 py-2.5 font-semibold hover:bg-white/15 lg:mt-auto">
                        <LogOut size={20} aria-hidden="true" /> {t('admin.logout')}
                    </button>
                </nav>
            </header>
            <main className="min-w-0 px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
                <Suspense fallback={<p role="status">{t('common.loading')}</p>}>
                    <Outlet />
                </Suspense>
            </main>
            <ScrollRestoration />
        </div>
    );
};

export default AdminLayout;
