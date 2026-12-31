import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Go } from '../components/Go';
import Logo from '../components/Logo';
import Wipe from '../components/motion/Wipe';
import Picture from '../components/Picture';
import { PHOTOS } from '../data/photos.js';
import { useLanguage } from '../i18n/useLanguage.js';

// Letak foto di layar lebar: sisi, jarak dari tepi, tinggi awal, lebar, dan seberapa cepat melayang naik
const FLOATS = [
    { photo: PHOTOS.craft1, side: 'left', inset: '0%', top: '5%', width: '30%', lift: 80 },
    { photo: PHOTOS.craft4, side: 'right', inset: '6%', top: '13%', width: '23%', lift: 300 },
    { photo: PHOTOS.craft5, side: 'left', inset: '9%', top: '34%', width: '21%', lift: 380 },
    { photo: PHOTOS.craft2, side: 'right', inset: '0%', top: '37%', width: '31%', lift: 110 },
    { photo: PHOTOS.craft6, side: 'left', inset: '1%', top: '60%', width: '29%', lift: 170 },
    { photo: PHOTOS.craft3, side: 'right', inset: '7%', top: '68%', width: '23%', lift: 320 },
];

const Floating = ({ float, progress }) => {
    const y = useTransform(progress, [0, 1], [float.lift, -float.lift]);
    return (
        <motion.div style={{ y, [float.side]: float.inset, top: float.top, width: float.width }} className="absolute aspect-[3/2]">
            <Wipe className="size-full"><Picture photo={float.photo} sizes="32vw" className="size-full" /></Wipe>
        </motion.div>
    );
};

const CraftScene = () => {
    const { t } = useLanguage();
    const still = useReducedMotion();
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const slow = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [30, -30]);
    const fast = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [120, -60]);

    const text = (
        <div className="flex flex-col items-start lg:items-center lg:text-center">
            <Wipe ratio={2.7} amount={0.6} className="w-full max-w-[24rem] lg:max-w-[30rem]"><Logo kind="craft" className="w-full" /></Wipe>
            <p className="lead mt-8 max-w-[34em] lg:mt-10">{t('craft.p1')}</p>
            <Go to="/company" className="btn-white -ml-2 mt-8 lg:ml-0">{t('home.craft')}</Go>
        </div>
    );

    return (
        <section ref={ref} className="relative overflow-clip bg-ink text-white">
            {/* Layar lebar: teks diam di tengah, foto melayang lewat di kiri dan kanan dengan kecepatan berbeda */}
            <div className="relative hidden h-[210vh] lg:block">
                {FLOATS.map((float) => <Floating key={float.photo.src} float={float} progress={scrollYProgress} />)}
                <div className="sticky top-0 grid h-svh place-items-center">
                    <div className="w-[34%]">{text}</div>
                </div>
            </div>

            <div className="page py-20 lg:hidden">
                {text}
                <div className="mt-14 grid grid-cols-2 gap-3 pb-16 sm:gap-5">
                    {[slow, fast].map((y, column) => (
                        <motion.div key={column} style={{ y }} className={`space-y-3 sm:space-y-5 ${column ? 'pt-20' : ''}`}>
                            {FLOATS.filter((_, i) => i % 2 === column).map(({ photo }) => (
                                <Wipe key={photo.src} ratio={0.85} className="aspect-[0.85]"><Picture photo={photo} sizes="50vw" className="size-full" /></Wipe>
                            ))}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CraftScene;
