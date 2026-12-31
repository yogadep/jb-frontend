import { useRef } from 'react';
import { useInView } from 'motion/react';
import { FaEnvelope, FaInstagram, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa';
import { useSelector } from 'react-redux';
import { EMAIL, INSTAGRAM, MAPS, STUDIO_PHONE } from '../data/contact.js';
import { useLanguage } from '../i18n/useLanguage.js';
import { waLink } from '../utility/whatsapp.js';
import { Go } from './Go';
import { LETTERS } from './logoPaths.js';

const PAGES = [
    { to: '/', key: 'nav.home' },
    { to: '/products', key: 'nav.product' },
    { to: '/about-us', key: 'nav.about' },
    { to: '/company', key: 'nav.company' },
    { to: '/contact-us', key: 'nav.contact' },
];

const Footer = () => {
    const { t } = useLanguage();
    const { admin, user } = useSelector((state) => state.auth);
    const logoRef = useRef(null);
    const seen = useInView(logoRef, { once: true, amount: 0.35 });
    const social = [
        { href: `mailto:${EMAIL}`, label: t('contact.mail'), icon: FaEnvelope },
        { href: INSTAGRAM, label: t('contact.instagram'), icon: FaInstagram },
        { href: waLink(STUDIO_PHONE, t('wa.price')), label: t('contact.whatsapp'), icon: FaWhatsapp },
        { href: MAPS, label: t('contact.maps'), icon: FaMapMarkerAlt },
    ];

    return (
        <footer className="overflow-hidden bg-ink text-white">
            <div className="page pt-20 lg:pt-28">
                <div className="flex flex-wrap justify-between gap-x-16 gap-y-12">
                    <div>
                        <a href={waLink(STUDIO_PHONE, t('wa.price'))} target="_blank" rel="noopener noreferrer" className="t-md font-semibold [font-stretch:62%] hover:underline hover:decoration-2 hover:underline-offset-8">
                            {STUDIO_PHONE}
                        </a>
                        <p className="mt-2"><a href={`mailto:${EMAIL}`} className="link lead">{EMAIL}</a></p>
                        <ul className="-ml-3 mt-6 flex">
                            {social.map(({ href, label, icon: Icon }) => (
                                <li key={href}>
                                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className="grid size-12 place-items-center text-xl hover:bg-white hover:text-ink">
                                        <Icon aria-hidden="true" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <ul className="grid content-start gap-x-12 gap-y-1 sm:grid-flow-col sm:grid-rows-3">
                        {PAGES.map(({ to, key }) => <li key={to}><Go to={to} className="inline-block py-1.5 hover:underline">{t(key)}</Go></li>)}
                        {!admin && !user && <li><Go to="/login" className="inline-block py-1.5 hover:underline">{t('nav.login')}</Go></li>}
                        {admin && <li><Go to="/dashboard" className="inline-block py-1.5 hover:underline">{t('nav.dashboard')}</Go></li>}
                    </ul>
                </div>

                {/* Huruf logo masuk satu per satu, bergantian dari atas dan bawah, menyusuri kemiringannya sendiri */}
                <svg ref={logoRef} viewBox="0 0 1280 205.8" role="img" aria-label="JIBO UNLIMITED" fill="currentColor" className={`giant mt-16 w-full lg:mt-24 ${seen ? 'is-in' : ''}`}>
                    {LETTERS.map((d, i) => <path key={d} d={d} fillRule="evenodd" style={{ '--i': i, '--d': i % 2 ? -1 : 1 }} />)}
                </svg>
                <p className="py-8 text-sm text-smoke">{t('footer.rights', { year: new Date().getFullYear() })}</p>
            </div>
        </footer>
    );
};

export default Footer;
