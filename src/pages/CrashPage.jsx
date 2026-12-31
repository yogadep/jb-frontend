import { useLanguage } from '../i18n/useLanguage.js';

// Ditampilkan router kalau ada halaman yang error, termasuk saat versi baru
// situs baru saja dipasang dan file lama sudah tidak ada.
const CrashPage = () => {
    const { t } = useLanguage();
    return (
        <main className="page min-h-dvh bg-white py-24 lg:py-40">
            <h1 className="t-lg">{t('error.crashTitle')}</h1>
            <p className="lead mt-6 max-w-prose">{t('error.crashText')}</p>
            <button type="button" onClick={() => window.location.reload()} className="btn-ink -ml-2 mt-10">{t('error.reload')}</button>
        </main>
    );
};

export default CrashPage;
