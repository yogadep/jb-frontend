import { createContext, useContext, useEffect } from 'react';

export const LanguageContext = createContext(null);

export const useLanguage = () => useContext(LanguageContext);

// Judul tab: "Galeri, JIBO UNLIMITED". Tanpa argumen, memakai judul beranda.
export const usePageTitle = (title) => {
    const { t } = useLanguage();
    const fallback = t('meta.title');
    useEffect(() => {
        document.title = title ? `${title}, JIBO UNLIMITED` : fallback;
    }, [title, fallback]);
};
