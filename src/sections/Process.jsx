import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import Blades from '../components/motion/Blades';
import { useMedia } from '../components/motion/useMedia.js';
import Wipe from '../components/motion/Wipe';
import Words from '../components/motion/Words';
import Picture from '../components/Picture';
import { PHOTOS } from '../data/photos.js';
import { useLanguage } from '../i18n/useLanguage.js';

const STEPS = [1, 2, 3, 4].map((number) => ({ number, photo: PHOTOS[`step${number}`] }));
const TALL = '(min-height: 40rem) and (min-width: 22.5rem)';

const StepTab = ({ index, active, progress, onPick, label }) => {
    const scaleX = useTransform(progress, [index / STEPS.length, (index + 1) / STEPS.length], [0, 1]);
    return (
        <li>
            <button type="button" onClick={onPick} aria-pressed={active} className={`block w-full pt-4 text-left transition-opacity duration-500 ${active ? '' : 'opacity-65 hover:opacity-100'}`}>
                <span className="relative block h-[3px] bg-white/35"><motion.span style={{ scaleX }} className="absolute inset-0 origin-left bg-white" /></span>
                <span className="mt-2.5 block font-semibold leading-tight"><span className="tabular-nums">{index + 1}</span><span className="hidden sm:inline">. {label}</span></span>
            </button>
        </li>
    );
};

// Satu layar yang diam sementara keempat langkah berganti mengikuti guliran
const Pinned = () => {
    const { t } = useLanguage();
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
    const [active, setActive] = useState(0);
    const { number, photo } = STEPS[active];

    useMotionValueEvent(scrollYProgress, 'change', (p) => {
        setActive(Math.min(STEPS.length - 1, Math.floor(p * STEPS.length)));
    });

    const goTo = (index) => {
        const box = ref.current.getBoundingClientRect();
        const range = box.height - window.innerHeight;
        window.scrollTo({ top: window.scrollY + box.top + (range * (index + 0.5)) / STEPS.length, behavior: 'smooth' });
    };

    return (
        <div ref={ref} style={{ height: `${STEPS.length * 85 + 100}svh` }}>
            <div className="sticky top-0 h-svh overflow-hidden">
                <Blades photo={photo} />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/60 lg:bg-gradient-to-tr lg:from-black/90 lg:via-black/50 lg:to-black/20" />
                <div className="page relative flex h-full flex-col justify-between pb-6 pt-20 sm:pb-10 lg:pt-28">
                    <div>
                        <Words className="t-lg">{t('process.title')}</Words>
                        <p className="lead mt-3 font-semibold">{t('process.intro')}</p>
                    </div>
                    <div>
                        <div key={number} aria-hidden="true" className="step-text max-w-[39rem]">
                            <Words as="h3" className="t-md">{t(`process.step${number}`)}</Words>
                            <p className="mt-4 text-[1.0625rem] sm:text-lg">{t(`process.step${number}a`)}</p>
                            <p className="mt-3 text-[1.0625rem] text-white/85 sm:text-lg">{t(`process.step${number}b`)}</p>
                        </div>
                        <ul aria-label={t('process.steps')} className="mt-8 grid grid-cols-4 gap-2 sm:gap-4 lg:mt-12">
                            {STEPS.map((step, i) => (
                                <StepTab key={step.number} index={i} active={i === active} progress={scrollYProgress} onPick={() => goTo(i)} label={t(`process.step${step.number}`)} />
                            ))}
                        </ul>
                    </div>
                </div>
                {/* Pembaca layar mendapat keempat langkahnya sekaligus */}
                <ol className="sr-only">
                    {STEPS.map(({ number: n }) => (
                        <li key={n}>{t(`process.step${n}`)}. {t(`process.step${n}a`)} {t(`process.step${n}b`)}</li>
                    ))}
                </ol>
            </div>
        </div>
    );
};

const Listed = () => {
    const { t } = useLanguage();
    return (
        <div className="page py-20">
            <h2 className="t-lg">{t('process.title')}</h2>
            <p className="lead mt-3 font-semibold">{t('process.intro')}</p>
            <ol className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2">
                {STEPS.map(({ number, photo }) => (
                    <li key={number}>
                        <Wipe className="aspect-[3/2]"><Picture photo={photo} sizes="50vw" className="size-full" /></Wipe>
                        <h3 className="t-sm mt-5">{number}. {t(`process.step${number}`)}</h3>
                        <p className="mt-3">{t(`process.step${number}a`)}</p>
                        <p className="mt-3 text-white/85">{t(`process.step${number}b`)}</p>
                    </li>
                ))}
            </ol>
        </div>
    );
};

const Process = () => {
    const tall = useMedia(TALL);
    return <section className="bg-ink text-white">{tall ? <Pinned /> : <Listed />}</section>;
};

export default Process;
