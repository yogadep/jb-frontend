import Wipe from './motion/Wipe';
import Photo from './Photo';
import { placement } from '../utility/photoLayout.js';
import { useLightbox } from './useLightbox.jsx';

const GRID = 'grid grid-flow-row-dense grid-cols-2 gap-1.5 md:grid-cols-6 md:gap-2.5';

export const PhotoGridSkeleton = ({ count = 6 }) => (
    <div className={GRID} aria-hidden="true">
        {Array.from({ length: count }, (_, i) => (
            <div key={i} className={`animate-pulse bg-current opacity-10 ${placement(i, count).cell}`} />
        ))}
    </div>
);

// items: [{ id, src, alt, caption, openLabel }]
const PhotoGrid = ({ items, askLink }) => {
    const { openPhoto, lightbox } = useLightbox(items, askLink);

    return (
        <>
            <ul className={GRID}>
                {items.map((item, i) => {
                    const { cell, sizes, ratio } = placement(i, items.length);
                    return (
                        <li key={item.id} className={`relative ${cell}`}>
                            <button
                                type="button"
                                onClick={(e) => openPhoto(i, e.currentTarget)}
                                aria-label={item.openLabel}
                                className="group absolute inset-0 focus-visible:z-10"
                            >
                                <Wipe ratio={ratio} delay={(i % 3) * 110} amount={0.15} className="size-full">
                                    <span className="block size-full overflow-hidden">
                                        <Photo src={item.src} alt={item.alt} sizes={sizes} className="photo-zoom size-full object-cover" />
                                    </span>
                                </Wipe>
                                <span className="photo-caption">{item.caption}</span>
                            </button>
                        </li>
                    );
                })}
            </ul>
            {lightbox}
        </>
    );
};

export default PhotoGrid;
