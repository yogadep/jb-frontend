import { Suspense } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import { useLanguage } from './i18n/useLanguage.js';

// Halaman yang dibuka dengan foto atau layar hitam penuh sampai ke tepi atas
const FULL_BLEED = ['/', '/company', '/about-us', '/contact-us'];

function App() {
  const { t } = useLanguage();
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#isi" className="sr-only z-[70] bg-white px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-2 focus:top-2">
        {t('nav.skip')}
      </a>
      <Header />
      <main id="isi" tabIndex={-1} className="flex-grow bg-white outline-none">
        {/* Tempat untuk kepala halaman. Hitam juga, supaya tidak berkedip putih saat kepala halamannya turun lagi */}
        {!FULL_BLEED.includes(pathname) && <div aria-hidden="true" className="h-[var(--header)] bg-ink" />}
        <Suspense fallback={<p className="page py-24" role="status">{t('common.loading')}</p>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  )
}

export default App
