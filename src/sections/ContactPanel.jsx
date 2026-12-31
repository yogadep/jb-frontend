import { useRef, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import Parallax from '../components/motion/Parallax';
import Words from '../components/motion/Words';
import Picture from '../components/Picture';
import { CATALOGS } from '../data/categories.js';
import { CRAFT_PHONE, STUDIO_PHONE } from '../data/contact.js';
import { PHOTOS } from '../data/photos.js';
import { useLanguage } from '../i18n/useLanguage.js';
import { waLink } from '../utility/whatsapp.js';

const EMPTY = { name: '', email: '', phone: '', service: 'wedding', date: '', message: '' };

const Field = ({ id, label, className = '', children }) => (
    <div className={className}>
        <label htmlFor={id} className="block text-sm text-white/75">{label}</label>
        {children}
    </div>
);

const ContactPanel = ({ as = 'h2' }) => {
    const { t, formatDate } = useLanguage();
    const nameRef = useRef(null);
    const [form, setForm] = useState(EMPTY);
    const [nameMissing, setNameMissing] = useState(false);
    const bind = (key) => ({
        id: `c-${key}`,
        className: 'line-field',
        value: form[key],
        onChange: (e) => {
            setForm((f) => ({ ...f, [key]: e.target.value }));
            if (key === 'name') setNameMissing(false);
        },
    });

    const submit = (e) => {
        e.preventDefault();
        const name = form.name.trim();
        if (!name) {
            setNameMissing(true);
            nameRef.current.focus();
            return;
        }
        const service = form.service === 'craft' ? t('contact.craft') : t(`category.${form.service}`);
        const text = [
            t('wa.name', { name }),
            t('wa.service', { service }),
            form.date && t('wa.date', { date: formatDate(form.date) }),
            form.email.trim() && t('wa.email', { email: form.email.trim() }),
            form.phone.trim() && t('wa.phone', { phone: form.phone.trim() }),
            form.message.trim(),
        ].filter(Boolean).join('\n');
        const number = form.service === 'craft' ? CRAFT_PHONE : STUDIO_PHONE;
        window.open(waLink(number, text), '_blank', 'noopener');
    };

    return (
        <section className="relative overflow-hidden bg-ink text-white">
            <Parallax amount={7} className="contact-photo">
                <Picture photo={PHOTOS.bukit} sizes="max(100vw, 120vh)" className="size-full" />
            </Parallax>
            <div className="page relative pb-20 pt-12 sm:pt-16 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:py-32">
                <Words as={as} className="t-lg max-w-[5.6em]">{t('contact.title')}</Words>
                <p className="lead mt-5 font-semibold">{t('contact.sub')}</p>
                <form onSubmit={submit} noValidate className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:max-w-[33rem]">
                    <Field id="c-name" label={t('contact.name')} className="sm:col-span-2">
                        <input
                            {...bind('name')}
                            ref={nameRef}
                            autoComplete="name"
                            maxLength={80}
                            aria-invalid={nameMissing}
                            aria-describedby={nameMissing ? 'c-name-error' : undefined}
                        />
                        {nameMissing && <p id="c-name-error" role="alert" className="mt-3 bg-danger px-3 py-2 font-semibold">{t('contact.nameRequired')}</p>}
                    </Field>
                    <Field id="c-email" label={t('contact.email')}>
                        <input {...bind('email')} type="email" autoComplete="email" maxLength={120} />
                    </Field>
                    <Field id="c-phone" label={t('contact.phone')}>
                        <input {...bind('phone')} type="tel" autoComplete="tel" maxLength={30} />
                    </Field>
                    <Field id="c-service" label={t('contact.service')}>
                        <select {...bind('service')}>
                            {CATALOGS.map(({ value }) => <option key={value} value={value}>{t(`category.${value}`)}</option>)}
                            <option value="craft">{t('contact.craft')}</option>
                        </select>
                    </Field>
                    <Field id="c-date" label={t('contact.date')}>
                        <input {...bind('date')} type="date" />
                    </Field>
                    <Field id="c-message" label={t('contact.message')} className="sm:col-span-2">
                        <textarea {...bind('message')} rows={2} maxLength={600} />
                    </Field>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-4 sm:col-span-2">
                        <button type="submit" className="btn-white -ml-2">
                            <FaWhatsapp aria-hidden="true" className="text-xl" /> {t('contact.submit')}
                        </button>
                        <p className="max-w-[24em] text-sm text-white/75">{t('contact.intro')}</p>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default ContactPanel;
