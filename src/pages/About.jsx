import { Fragment, useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import Blades from '../components/motion/Blades';
import CountUp from '../components/motion/CountUp';
import LitText from '../components/motion/LitText';
import Parallax from '../components/motion/Parallax';
import { useMedia } from '../components/motion/useMedia.js';
import Wipe from '../components/motion/Wipe';
import Words from '../components/motion/Words';
import Picture from '../components/Picture';
import { PHOTOS } from '../data/photos.js';
import { useLanguage, usePageTitle } from '../i18n/useLanguage.js';
import Process from '../sections/Process';

// wide: foto yang sama di layar lebar, digeser supaya tepi miringnya tidak memotong wajah atau bingkai jamnya
const CHAPTERS = [
    { key: 'p1', photo: PHOTOS.pelaminan, wide: { ...PHOTOS.pelaminan, focus: '41% 70%' }, alt: 'about.photo1' },
    { key: 'p2', photo: PHOTOS.akad, wide: PHOTOS.akad, alt: 'about.photo2' },
    { key: 'p3', photo: PHOTOS.craft1, wide: { ...PHOTOS.craft1, focus: '4% 45%' }, alt: 'about.photo3' },
];

const Title = () => {
    const { t } = useLanguage();
    return (
        <>
            <Words as="h1" className="t-lg max-w-[5.6em]">{t('about.title')}</Words>
            <p className="lead mt-5 font-semibold">{t('about.since')}</p>
        </>
    );
};

const Chapter = ({ text, onActive }) => {
    const ref = useRef(null);
    const active = useInView(ref, { margin: '-45% 0px -45% 0px' });
    useEffect(() => { if (active) onActive(); }, [active, onActive]);
    return (
        <div ref={ref} className="flex min-h-svh items-center py-10">
            <LitText offset={['start 0.88', 'end 0.65']} className="text-[clamp(1.25rem,1.85vw,2.1rem)] font-medium leading-[1.36]">{text}</LitText>
        </div>
    );
};

// Layar lebar: foto diam di kanan dan berganti mengikuti paragraf yang sedang dibaca di kirinya
const SideBySide = () => {
    const { t } = useLanguage();
    const [current, setCurrent] = useState(0);
    return (
        <>
            <div className="about-photo" role="img" aria-label={t(CHAPTERS[current].alt)}>
                <Blades photo={CHAPTERS[current].wide} />
            </div>
            <div className="page about-text">
                <div className="w-[36%]">
                    <div className="flex min-h-svh flex-col justify-end pb-16 pt-12"><Title /></div>
                    {CHAPTERS.map(({ key }, i) => <Chapter key={key} text={t(`about.${key}`)} onActive={() => setCurrent(i)} />)}
                </div>
            </div>
        </>
    );
};

// Layar sempit: tiap paragraf di bawah fotonya sendiri dan semuanya ikut bergulir, supaya foto tidak pernah menutupi teks
const Stacked = () => {
    const { t } = useLanguage();
    const text = 'text-[clamp(1.3rem,calc(0.9rem+1.6vw),1.9rem)] font-medium leading-[1.36]';
    const [first, ...rest] = CHAPTERS;
    return (
        <>
            <Parallax amount={14} className="about-top">
                <Picture photo={first.photo} alt={t(first.alt)} eager sizes="max(100vw, 100vh)" className="size-full" />
            </Parallax>
            <div className="page pb-20 pt-12">
                <Title />
                <LitText className={`mt-14 ${text}`}>{t(`about.${first.key}`)}</LitText>
            </div>
            {rest.map(({ key, photo, alt }, i) => (
                <Fragment key={key}>
                    <Wipe className={`about-cut ${i % 2 ? 'about-cut-right' : ''}`}>
                        <Parallax className="relative size-full">
                            <Picture photo={photo} alt={t(alt)} sizes="120vw" className="size-full" />
                        </Parallax>
                    </Wipe>
                    <div className="page pb-20 pt-10"><LitText className={text}>{t(`about.${key}`)}</LitText></div>
                </Fragment>
            ))}
        </>
    );
};

const About = () => {
    const { t } = useLanguage();
    usePageTitle(t('nav.about'));
    const wide = useMedia('(min-width: 1024px)');
    const facts = [
        { to: 500, suffix: '+', label: t('about.projects') },
        { to: new Date().getFullYear() - 2018, suffix: '+', label: t('about.years') },
        { to: 100, suffix: '%', label: t('about.clients') },
    ];

    return (
        <>
            <section className="relative bg-ink text-white">{wide ? <SideBySide /> : <Stacked />}</section>

            <section className="bg-white">
                <dl className="page grid gap-x-8 gap-y-12 py-24 sm:grid-cols-3 lg:py-40">
                    {facts.map(({ to, suffix, label }) => (
                        <div key={label} className="flex flex-col-reverse justify-end">
                            <dt className="lead mt-3 font-semibold">{label}</dt>
                            <dd className="t-stat"><CountUp to={to} suffix={suffix} /></dd>
                        </div>
                    ))}
                </dl>
            </section>

            <Process />
        </>
    );
};

export default About;
