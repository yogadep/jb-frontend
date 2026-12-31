import { useRef } from 'react';
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from 'motion/react';
import LitText from '../components/motion/LitText';
import { Go } from '../components/Go';
import Picture from '../components/Picture';
import { PHOTOS } from '../data/photos.js';
import { useLanguage } from '../i18n/useLanguage.js';
import Hero from './Hero';

// Bagian pembuka beranda. Foto hero diam di tempat sementara layar cerita menyapunya dari kanan
// dengan tepi miring, mengikuti guliran. Di layar yang terlalu pendek keduanya cukup berurutan.
const Opening = () => {
    const { t } = useLanguage();
    const still = useReducedMotion();
    const trackRef = useRef(null);
    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
    // Tepi sapuan berjalan dari luar kanan layar sampai habis di kiri
    const edge = useTransform(scrollYProgress, [0.04, 0.92], [1, 0]);
    const clipPath = useMotionTemplate`polygon(calc((100% + 54svh) * ${edge}) 0, calc(100% + 54svh) 0, 100% 100%, calc((100% + 54svh) * ${edge} - 54svh) 100%)`;
    const titleX = useTransform(scrollYProgress, [0.1, 0.95], ['38vw', '0vw']);
    const photoScale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);

    return (
        <>
            <div ref={trackRef} className="opening">
                <section ref={heroRef} className="opening-screen relative overflow-hidden bg-ink text-white">
                    <Hero sectionRef={heroRef} progress={scrollYProgress} />
                </section>

                <motion.section style={still ? undefined : { '--sweep': clipPath }} className="opening-screen opening-story overflow-hidden bg-white">
                    <div className="story-photo">
                        <motion.div style={still ? undefined : { scale: photoScale }} className="size-full">
                            <Picture photo={PHOTOS.pengantin} alt="" sizes="max(100vw, 150vh)" className="size-full" />
                        </motion.div>
                    </div>
                    <motion.div style={still ? undefined : { x: titleX }} className="page relative pt-24 sm:pt-28 lg:flex lg:h-full lg:flex-col lg:justify-between lg:pb-14">
                        <h2 className="t-story max-w-[5.4em]">{t('about.title')}</h2>
                        <p className="lead mt-5 font-semibold">{t('about.since')}</p>
                    </motion.div>
                </motion.section>
            </div>

            <section className="bg-white">
                <div className="page py-24 lg:py-40">
                    <LitText className="max-w-[31em] text-[clamp(1.5rem,3.15vw,2.9rem)] font-medium leading-[1.24] tracking-[-0.012em]">{t('about.p1')}</LitText>
                    <Go to="/about-us" className="btn-ink -ml-2 mt-12">{t('home.story')}</Go>
                </div>
            </section>
        </>
    );
};

export default Opening;
