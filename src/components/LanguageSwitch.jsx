import { useLanguage } from '../i18n/useLanguage.js';
import { move } from '../utility/move.js';

const OPTIONS = [
    { code: 'id', short: 'ID', name: 'Bahasa Indonesia' },
    { code: 'en', short: 'EN', name: 'English' },
];

const LanguageSwitch = ({ className = '' }) => {
    const { lang, setLang, t } = useLanguage();
    return (
        <div role="group" aria-label={t('nav.language')} className={`relative isolate flex ${className}`}>
            {/* Penanda miring bergeser ke bahasa yang aktif */}
            <span
                aria-hidden="true"
                className="absolute inset-y-1.5 left-1 -z-10 w-9 -skew-x-[28deg] bg-current transition-transform duration-500 ease-wipe"
                style={{ transform: `translateX(${lang === 'en' ? '2.75rem' : 0}) skewX(-28deg)` }}
            />
            {OPTIONS.map(({ code, short, name }) => (
                <button
                    key={code}
                    type="button"
                    lang={code}
                    aria-pressed={lang === code}
                    aria-label={name}
                    title={name}
                    onClick={() => { if (code !== lang) move('page', () => setLang(code)); }}
                    className={`grid h-11 w-11 place-items-center text-sm font-bold ${lang === code ? '' : 'opacity-70 hover:opacity-100'}`}
                >
                    <span className={lang === code ? 'text-ink' : ''}>{short}</span>
                </button>
            ))}
        </div>
    );
};

export default LanguageSwitch;
