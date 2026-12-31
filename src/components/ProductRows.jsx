import { usePhotoItems } from './usePhotoItems.js';
import { useLightbox } from './useLightbox.jsx';
import Photo from './Photo';
import Wipe from './motion/Wipe';
import Words from './motion/Words';
import { useLanguage } from '../i18n/useLanguage.js';

// Katalog produk: foto dengan nama dan deskripsi yang diketik di dashboard, bergantian kiri dan kanan
const ProductRows = ({ products }) => {
    const { t } = useLanguage();
    const { toItem, askLink } = usePhotoItems();
    const items = products.map((product) => ({
        ...toItem(product),
        alt: product.name,
        caption: product.name,
        openLabel: t('gallery.open', { service: product.name }),
    }));
    const { openPhoto, lightbox } = useLightbox(items, askLink);

    return (
        <>
            <ul className="space-y-16 lg:space-y-24">
                {products.map(({ _id, name, description }, i) => (
                    <li key={_id} className={`grid items-center gap-x-14 gap-y-6 ${i % 2 ? 'lg:grid-cols-[5fr_8fr]' : 'lg:grid-cols-[8fr_5fr]'}`}>
                        <button
                            type="button"
                            onClick={(e) => openPhoto(i, e.currentTarget)}
                            aria-label={items[i].openLabel}
                            className={`group block aspect-[3/2] w-full ${i % 2 ? 'lg:order-2' : ''}`}
                        >
                            <Wipe className="size-full">
                                <span className="block size-full overflow-hidden">
                                    <Photo src={items[i].src} alt={name} sizes="(min-width: 1024px) 60vw, 100vw" className="photo-zoom size-full object-cover" />
                                </span>
                            </Wipe>
                        </button>
                        <div className="min-w-0">
                            <Words className="t-md break-words">{name}</Words>
                            {description !== name && <p className="lead mt-4 max-w-[34em] whitespace-pre-wrap break-words text-white/85">{description}</p>}
                        </div>
                    </li>
                ))}
            </ul>
            {lightbox}
        </>
    );
};

export default ProductRows;
