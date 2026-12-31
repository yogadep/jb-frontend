import { useCallback, useEffect, useMemo, useState } from 'react';
import id from './id.js';
import en from './en.js';
import { translate } from './translate.js';
import { LanguageContext } from './useLanguage.js';

const DICTIONARIES = { id, en };
const STORAGE_KEY = 'jibo-lang';

const savedLanguage = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved in DICTIONARIES ? saved : 'id';
    } catch {
        return 'id';
    }
};

const LanguageProvider = ({ children }) => {
    const [lang, setLangState] = useState(savedLanguage);

    useEffect(() => {
        document.documentElement.lang = lang;
    }, [lang]);

    const setLang = useCallback((next) => {
        setLangState(next);
        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch { /* mode privat: pilihan berlaku sampai tab ditutup */ }
    }, []);

    const value = useMemo(() => {
        const locale = lang === 'id' ? 'id-ID' : 'en-GB';
        return {
            lang,
            setLang,
            t: (key, vars) => translate(DICTIONARIES[lang], key, vars),
            formatDate: (date) => new Date(date).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' }),
            locale,
        };
    }, [lang, setLang]);

    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export default LanguageProvider;
