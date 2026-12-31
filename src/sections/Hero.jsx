import { useEffect, useState } from 'react';
import { useInView, useReducedMotion, motion, useTransform } from 'motion/react';
import { FaWhatsapp } from 'react-icons/fa';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import Blades, { ready } from '../components/motion/Blades';
import Intro from '../components/motion/Intro';
import Words from '../components/motion/Words';
import { STUDIO_PHONE } from '../data/contact.js';
import { PHOTOS } from '../data/photos.js';
import { useLanguage } from '../i18n/useLanguage.js';
import { waLink } from '../utility/whatsapp.js';

const SLIDES = [
    { photo: PHOTOS.akad, kind: 'hero.photography', label: 'category.wedding' },
    { photo: PHOTOS.wisuda, kind: 'hero.photography', label: 'category.graduation' },
    { photo: PHOTOS.taman, kind: 'hero.photography', label: 'category.maternity' },
    { photo: PHOTOS.kabut, kind: 'hero.photography', label: 'category.prewededding' },
    { photo: PHOTOS.mahar, kind: 'hero.craft', label: 'hero.gifts' },
];

const roundButton = 'grid size-11 place-items-center hover:bg-white hover:text-ink';

// `progress`: 0 saat halaman di paling atas, 1 saat bagian berikutnya sudah menutup penuh
const Hero = ({ sectionRef, progress }) => {
    const { t } = useLanguage();
    const still = useReducedMotion();
    const visible = useInView(sectionRef, { amount: 0.4 });
    const [index, setIndex] = useState(0);
    const [opened, setOpened] = useState(false);
    const [paused, setPaused] = useState(false);
    const [covered, setCovered] = useState(false);
    const x = useTransform(progress, [0, 1], ['0%', '-14%']);
    const shade = useTransform(progress, [0, 1], [0, 0.55]);
    const running = opened && visible && !covered && !paused && !still;
    const step = (by) => setIndex((i) => (i + by + SLIDES.length) % SLIDES.length);

    useEffect(() => progress.on('change', (p) => setCovered(p > 0.7)), [progress]);

    // Foto lain disiapkan setelah pembuka selesai, supaya langsung lengkap saat bilahnya bergerak
    useEffect(() => {
        if (!opened) return undefined;
        const timer = setTimeout(() => SLIDES.forEach(({ photo }) => ready(photo)), 1200);
        return () => clearTimeout(timer);
    }, [opened]);

    return (
        <>
            <Intro onOpen={() => setOpened(true)} />
            <motion.div style={{ '--x': x }} className="hero-photo absolute inset-0">
                <Blades photo={SLIDES[index].photo} imageClass={still ? '' : 'drift'} />
            </motion.div>
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 via-55% to-black/25" />
            <motion.div aria-hidden="true" style={{ opacity: shade }} className="absolute inset-0 bg-black" />

            <div className={`page relative flex h-full flex-col justify-end pb-5 pt-28 sm:pb-8 ${opened ? 'is-in' : ''}`}>
                <Words as="h1" start={opened} className="t-hero">{t('hero.title')}</Words>
                <div className="hero-rise mt-6 flex flex-wrap items-center gap-x-8 gap-y-4 lg:mt-8">
                    <a href={waLink(STUDIO_PHONE, t('wa.price'))} target="_blank" rel="noopener noreferrer" className="btn-white -ml-2">
                        <FaWhatsapp aria-hidden="true" className="text-xl" /> {t('hero.ask')}
                    </a>
                    <p className="lead font-semibold">{t('hero.sub')}</p>
                </div>

                <div role="group" aria-label={t('hero.slides')} className="hero-rise mt-7 flex items-end gap-4 sm:mt-10 sm:gap-6">
                    <ul className="grid flex-1 grid-cols-5 gap-2 sm:gap-4">
                        {SLIDES.map(({ kind, label }, i) => (
                            <li key={label}>
                                <button
                                    type="button"
                                    aria-label={`${t(kind)}, ${t(label)}`}
                                    aria-pressed={i === index}
                                    onClick={() => setIndex(i)}
                                    className={`block w-full pt-4 text-left transition-opacity duration-500 ${i === index ? '' : 'opacity-65 hover:opacity-100'}`}
                                >
                                    <span className="relative block h-[3px] bg-white/35">
                                        {i === index && (
                                            <span
                                                key={`${index}-${still}`}
                                                className={`absolute inset-0 origin-left bg-white ${still ? '' : 'countdown'}`}
                                                style={{ animationPlayState: running ? 'running' : 'paused' }}
                                                onAnimationEnd={() => step(1)}
                                            />
                                        )}
                                    </span>
                                    <span className="mt-2.5 hidden text-sm text-white/80 sm:block">{t(kind)}</span>
                                    <span className="hidden font-semibold leading-tight sm:block">{t(label)}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="hero-rise mt-1 flex items-center justify-between sm:mt-2">
                    <p className="font-semibold sm:hidden" aria-live="off">{t(SLIDES[index].kind)}: {t(SLIDES[index].label)}</p>
                    <div className="-mr-2 flex sm:-ml-3 sm:mr-0">
                        <button type="button" onClick={() => step(-1)} aria-label={t('hero.prev')} className={roundButton}><ArrowLeft aria-hidden="true" /></button>
                        <button type="button" onClick={() => step(1)} aria-label={t('hero.next')} className={roundButton}><ArrowRight aria-hidden="true" /></button>
                        {!still && (
                            <button type="button" onClick={() => setPaused((p) => !p)} aria-label={t(paused ? 'hero.play' : 'hero.pause')} className={roundButton}>
                                {paused ? <Play size={20} aria-hidden="true" /> : <Pause size={20} aria-hidden="true" />}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Hero;
