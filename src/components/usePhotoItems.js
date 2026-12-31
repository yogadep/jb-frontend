import { useLanguage } from '../i18n/useLanguage.js';
import { STUDIO_PHONE } from '../data/contact.js';
import { photoUrl } from '../utility/photo.js';
import { waLink } from '../utility/whatsapp.js';

// Mengubah data produk dari API menjadi item untuk PhotoGrid
export const usePhotoItems = () => {
    const { t } = useLanguage();
    return {
        toItem: (product) => {
            const service = t(`category.${product.category}`);
            return {
                id: product._id,
                src: product.image,
                alt: t('gallery.alt', { service }),
                caption: service,
                openLabel: t('gallery.open', { service }),
            };
        },
        askLink: (item) => waLink(STUDIO_PHONE, t('wa.photo', { url: photoUrl(item.src, 1200) })),
    };
};
