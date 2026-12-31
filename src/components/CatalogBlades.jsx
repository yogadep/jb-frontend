import { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { CATALOGS, categoryPath } from '../data/categories.js';
import { useLanguage } from '../i18n/useLanguage.js';
import { Go } from './Go';
import Picture from './Picture';

// Enam katalog sebagai bilah foto miring. Bilah yang disentuh kursor melebar dan fotonya berwarna.
// Di layar kecil bilahnya digeser ke samping, dan yang di tengah yang berwarna.
// `children` mengisi segitiga kosong di kiri atas.
const CatalogBlades = ({ compact = false, children }) => {
    const { t } = useLanguage();
    const listRef = useRef(null);
    const seen = useInView(listRef, { once: true, amount: compact ? 0 : 0.2 });
    const [active, setActive] = useState(0);

    useEffect(() => {
        const list = listRef.current;
        const onScroll = () => {
            const middle = list.getBoundingClientRect().left + list.clientWidth / 2;
            const distance = [...list.children].map((slice) => {
                const box = slice.getBoundingClientRect();
                return Math.abs(box.left + box.width / 2 - middle);
            });
            setActive(distance.indexOf(Math.min(...distance)));
        };
        list.addEventListener('scroll', onScroll, { passive: true });
        return () => list.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <div className={`catalogs ${compact ? 'catalogs-compact' : ''}`}>
            {children}
            <ul ref={listRef} className={`slices ${seen ? 'is-in' : ''}`}>
                {CATALOGS.map(({ value, cover }, i) => (
                    <li
                        key={value}
                        className="slice"
                        data-active={i === active}
                        style={{ '--i': i, '--d': i % 2 ? -1 : 1, '--fx': cover.focus.split(' ')[0] }}
                        onPointerEnter={(e) => { if (e.pointerType === 'mouse') setActive(i); }}
                    >
                        <Go to={categoryPath(value)} onFocus={() => setActive(i)} className="slice-link">
                            <span className="slice-door">
                                <span className="slice-inner">
                                    <Picture photo={cover} sizes={compact ? '25rem' : '(min-width: 1024px) 80rem, 100vw'} className="slice-image" />
                                    <span aria-hidden="true" className="slice-shade" />
                                    <span className="slice-label">{t(`category.${value}`)}</span>
                                </span>
                            </span>
                        </Go>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default CatalogBlades;
