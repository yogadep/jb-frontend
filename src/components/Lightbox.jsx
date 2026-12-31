import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useLanguage } from '../i18n/useLanguage.js';
import Photo from './Photo';

const iconButton = 'grid size-12 place-items-center bg-black/50 text-white transition-colors hover:bg-white hover:text-ink';

const Lightbox = ({ items, index, onChange, onClose, askLink, thumbAt }) => {
    const { t } = useLanguage();
    const ref = useRef(null);
    const touchX = useRef(null);
    const [leaving, setLeaving] = useState(null); // { index, by }: foto sebelumnya, ditutup foto baru
    const item = items[index];

    const step = (by) => {
        if (items.length < 2) return;
        setLeaving({ index, by });
        onChange((index + by + items.length) % items.length);
    };

    useEffect(() => {
        const dialog = ref.current;
        dialog.showModal();
        const { overflow } = document.documentElement.style;
        document.documentElement.style.overflow = 'hidden';
        return () => {
            document.documentElement.style.overflow = overflow;
            dialog.close();
        };
    }, []);

    const onKeyDown = (e) => {
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
    };

    const onTouchEnd = (e) => {
        const moved = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(moved) > 50) step(moved > 0 ? -1 : 1);
    };

    // Ukuran bingkai mengikuti foto kecilnya, jadi sudah pas sebelum foto besarnya selesai diunduh
    const frame = (i) => {
        const thumb = thumbAt(i);
        const ratio = thumb?.naturalWidth ? thumb.naturalWidth / thumb.naturalHeight : 1.5;
        return {
            aspectRatio: ratio,
            width: `min(100cqw, ${100 * ratio}cqh)`,
            backgroundImage: thumb?.currentSrc ? `url("${thumb.currentSrc}")` : undefined,
        };
    };

    return (
        <dialog
            ref={ref}
            aria-label={t('lightbox.label')}
            onCancel={(e) => { e.preventDefault(); onClose(); }}
            onKeyDown={onKeyDown}
            onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
            onTouchEnd={onTouchEnd}
            className="m-0 h-dvh max-h-none w-screen max-w-none bg-black p-0 text-white"
        >
            <div className="flex h-full flex-col">
                <div className="flex items-center justify-between py-3 pl-5 pr-3">
                    <p aria-live="polite" className="tabular-nums">{t('lightbox.position', { current: index + 1, total: items.length })}</p>
                    <button type="button" autoFocus onClick={onClose} aria-label={t('lightbox.close')} className={`${iconButton} bg-transparent`}>
                        <X aria-hidden="true" />
                    </button>
                </div>
                <div className="lightbox-stage">
                    {leaving && (
                        <div key={`${leaving.index}-out`} aria-hidden="true" className="lightbox-photo" style={frame(leaving.index)} />
                    )}
                    <div
                        key={index}
                        style={{ ...frame(index), viewTransitionName: 'photo', '--by': leaving?.by ?? 1 }}
                        className={`lightbox-photo ${leaving ? (leaving.by > 0 ? 'lightbox-next' : 'lightbox-prev') : ''}`}
                        onAnimationEnd={() => setLeaving((l) => l && { ...l, index })}
                    >
                        <Photo src={item.src} alt={item.alt} eager sizes="100vw" className="size-full object-cover" />
                    </div>
                    {items.length > 1 && (
                        <>
                            <button type="button" onClick={() => step(-1)} aria-label={t('lightbox.prev')} className={`${iconButton} absolute left-2 top-1/2 -translate-y-1/2 sm:left-5`}>
                                <ArrowLeft aria-hidden="true" />
                            </button>
                            <button type="button" onClick={() => step(1)} aria-label={t('lightbox.next')} className={`${iconButton} absolute right-2 top-1/2 -translate-y-1/2 sm:right-5`}>
                                <ArrowRight aria-hidden="true" />
                            </button>
                        </>
                    )}
                </div>
                <div className="flex min-h-[5.25rem] flex-wrap items-center justify-between gap-3 py-4 pl-5 pr-3">
                    <p className="t-sm font-semibold [font-stretch:62%]">{item.caption}</p>
                    {askLink && (
                        <a href={askLink(item)} target="_blank" rel="noopener noreferrer" className="btn-white">
                            <FaWhatsapp aria-hidden="true" className="text-xl" /> {t('lightbox.ask')}
                        </a>
                    )}
                </div>
            </div>
        </dialog>
    );
};

export default Lightbox;
