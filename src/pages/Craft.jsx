import { Fragment } from 'react';
import { BookHeart, Gift, Gem, Package } from 'lucide-react';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import Logo from '../components/Logo';
import LitText from '../components/motion/LitText';
import Parallax from '../components/motion/Parallax';
import Wipe from '../components/motion/Wipe';
import Words from '../components/motion/Words';
import PhotoGrid from '../components/PhotoGrid';
import Picture from '../components/Picture';
import { CRAFT_INSTAGRAM, CRAFT_PHONE } from '../data/contact.js';
import { PHOTOS } from '../data/photos.js';
import { useLanguage, usePageTitle } from '../i18n/useLanguage.js';
import { waLink } from '../utility/whatsapp.js';

const WORKS = [1, 2, 3, 4, 5, 6];
const SERVICES = [
    { key: 'dowry', icon: Gem },
    { key: 'box', icon: Package },
    { key: 'invitation', icon: BookHeart },
    { key: 'gift', icon: Gift },
];

const Craft = () => {
    const { t } = useLanguage();
    usePageTitle('Jibo Craft');

    const order = waLink(CRAFT_PHONE, t('wa.craft'));
    const outside = { target: '_blank', rel: 'noopener noreferrer', className: 'link' };
    const links = {
        '{whatsapp}': <a href={order} {...outside}>WhatsApp</a>,
        '{instagram}': <a href={CRAFT_INSTAGRAM} {...outside}>Instagram</a>,
    };
    const works = WORKS.map((n) => {
        const caption = t(`craft.photo${n}`);
        return { id: n, src: PHOTOS[`craft${n}`].src, alt: caption, caption, openLabel: t('gallery.open', { service: caption }) };
    });

    return (
        <>
            <section className="relative flex min-h-svh flex-col justify-end overflow-hidden bg-ink text-white">
                <Parallax amount={8} className="!absolute inset-0">
                    <Picture photo={PHOTOS.craft1} eager sizes="max(100vw, 150vh)" className="drift size-full" />
                </Parallax>
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/50" />
                <div className="page relative pb-14 pt-32 lg:pb-20">
                    <h1><Wipe ratio={2.7} className="w-full max-w-[min(46rem,82vw)]"><Logo kind="craft" className="w-full" /></Wipe></h1>
                    <p className="lead mt-10 max-w-[36em] lg:mt-14">{t('craft.p1')}</p>
                </div>
            </section>

            <section className="overflow-x-clip bg-white">
                <div className="page grid gap-x-16 gap-y-12 py-24 lg:grid-cols-[7fr_5fr] lg:py-40">
                    <LitText className="text-[clamp(1.4rem,2.5vw,2.35rem)] font-medium leading-[1.3]">{t('craft.p2')}</LitText>
                    <div className="lg:pt-40">
                        <Wipe className="aspect-[3/2]"><Picture photo={PHOTOS.craft5} sizes="(min-width: 1024px) 40vw, 100vw" className="size-full" /></Wipe>
                        <p className="lead mt-8">{t('craft.p3')}</p>
                    </div>
                </div>

                <div className="page pb-24 lg:pb-40">
                    <Words className="t-lg mb-10 lg:mb-16">{t('craft.services')}</Words>
                    <ul className="border-b border-line">
                        {SERVICES.map(({ key, icon: Icon }) => (
                            <li key={key} className="craft-row">
                                <Icon aria-hidden="true" strokeWidth={1.5} className="size-9 shrink-0 lg:size-12" />
                                <h3 className="t-md">{t(`craft.${key}`)}</h3>
                                <p className="lead col-span-2 lg:col-span-1">{t(`craft.${key}Text`)}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="bg-ink text-white">
                <div className="page py-24 lg:py-36">
                    <Words className="t-lg mb-10 lg:mb-16">{t('craft.works')}</Words>
                    <PhotoGrid items={works} />
                    <div className="mt-20 grid items-end gap-x-16 gap-y-10 lg:mt-28 lg:grid-cols-[1fr_auto]">
                        <p className="lead max-w-[42em]">
                            {t('craft.p4').split(/(\{\w+\})/).map((piece, i) => <Fragment key={i}>{links[piece] ?? piece}</Fragment>)}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                            <a href={order} target="_blank" rel="noopener noreferrer" className="btn-white -ml-2">
                                <FaWhatsapp aria-hidden="true" className="text-xl" /> {t('craft.ask')}
                            </a>
                            <a href={CRAFT_INSTAGRAM} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-2">
                                <FaInstagram aria-hidden="true" className="text-xl" /> jibocraft
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Craft;
