import { EMAIL, INSTAGRAM, MAPS, STUDIO_PHONE } from '../data/contact.js';
import { useLanguage, usePageTitle } from '../i18n/useLanguage.js';
import ContactPanel from '../sections/ContactPanel';
import { waLink } from '../utility/whatsapp.js';

const Contact = () => {
    const { t } = useLanguage();
    usePageTitle(t('nav.contact'));
    const rows = [
        { label: t('contact.whatsapp'), href: waLink(STUDIO_PHONE, t('wa.price')), text: STUDIO_PHONE },
        { label: t('contact.mail'), href: `mailto:${EMAIL}`, text: EMAIL },
        { label: t('contact.instagram'), href: INSTAGRAM, text: '@jibounlimited' },
        { label: t('contact.location'), href: MAPS, text: t('contact.maps') },
    ];

    return (
        <>
            <ContactPanel as="h1" />
            <section className="bg-white">
                <dl className="page py-20 lg:py-32">
                    {rows.map(({ label, href, text }) => (
                        <div key={label} className="contact-row">
                            <dt className="lead">{label}</dt>
                            <dd className="t-md min-w-0 font-semibold [font-stretch:62%]">
                                <a href={href} target="_blank" rel="noopener noreferrer" className="group block break-words"><span className="link-inner">{text}</span></a>
                            </dd>
                        </div>
                    ))}
                </dl>
            </section>
        </>
    );
};

export default Contact;
