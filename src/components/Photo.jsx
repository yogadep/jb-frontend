import { useState } from 'react';
import { photoSrcSet, photoUrl } from '../utility/photo.js';
import { useLanguage } from '../i18n/useLanguage.js';

// Foto dari API (Cloudinary). Kalau gagal dimuat, kotaknya diisi keterangan.
const Photo = ({ src, alt, sizes = '100vw', className = '', eager = false }) => {
    const { t } = useLanguage();
    const [failedSrc, setFailedSrc] = useState(null);

    if (!src || failedSrc === src) {
        return (
            <span className={`grid place-items-center bg-ash p-4 text-center text-sm text-muted ${className}`}>
                {t('common.noPhoto')}
            </span>
        );
    }
    return (
        <img
            src={photoUrl(src, 1200)}
            srcSet={photoSrcSet(src)}
            sizes={sizes}
            alt={alt}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setFailedSrc(src)}
            className={className}
        />
    );
};

export default Photo;
