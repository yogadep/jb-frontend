import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from 'motion/react';
import Photo from '../components/Photo';
import { useLightbox } from '../components/useLightbox.jsx';
import { usePhotoItems } from '../components/usePhotoItems.js';
import { useFetchGetAllProductsQuery } from '../redux/features/product/productApi';
import { mixCatalogs } from '../utility/mixCatalogs.js';

const COUNT = 12;

// Foto terbaru dari katalog, berjalan ke samping mengikuti guliran.
// Makin cepat digulir, makin miring fotonya, seperti huruf logo JIBO.
const Reel = () => {
    const { data, isLoading } = useFetchGetAllProductsQuery();
    const { toItem, askLink } = usePhotoItems();
    const still = useReducedMotion();
    const ref = useRef(null);
    const { scrollYProgress, scrollY } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 22, mass: 0.5 });
    const x = useTransform(smooth, [0, 1], ['6vw', '-105vw']);
    const speed = useSpring(useVelocity(scrollY), { stiffness: 120, damping: 28 });
    const skewX = useTransform(speed, [-3200, 0, 3200], [16, 0, -16]);
    const items = mixCatalogs(data?.products ?? []).slice(0, COUNT).map(toItem);
    const { openPhoto, lightbox } = useLightbox(items, askLink);

    return (
        <section ref={ref} className="overflow-hidden bg-ink pb-24 pt-14 text-white lg:pb-36 lg:pt-20">
            <motion.ul style={still ? undefined : { x, skewX }} className={`flex h-[clamp(11rem,25vw,24rem)] w-max gap-2 ${still ? 'max-w-full overflow-x-auto' : ''}`}>
                {isLoading && [0, 1, 2, 3, 4].map((i) => <li key={i} aria-hidden="true" className="aspect-[3/2] h-full shrink-0 animate-pulse bg-white/10" />)}
                {items.map((item, i) => (
                    <li key={item.id} className="h-full shrink-0">
                        <button type="button" onClick={(e) => openPhoto(i, e.currentTarget)} aria-label={item.openLabel} className="block h-full overflow-hidden focus-visible:-outline-offset-4">
                            <Photo src={item.src} alt={item.alt} sizes="36rem" className="aspect-[3/2] h-full w-auto object-cover transition-transform duration-1000 ease-out hover:scale-105" />
                        </button>
                    </li>
                ))}
            </motion.ul>
            {lightbox}
        </section>
    );
};

export default Reel;
