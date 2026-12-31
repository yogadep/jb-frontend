import { Navigate, NavLink, useParams } from 'react-router-dom';
import { Go } from '../components/Go';
import LoadError from '../components/LoadError';
import Words from '../components/motion/Words';
import PhotoGrid, { PhotoGridSkeleton } from '../components/PhotoGrid';
import ProductRows from '../components/ProductRows';
import { usePhotoItems } from '../components/usePhotoItems.js';
import { CATEGORIES, categoryFromSlug } from '../data/categories.js';
import { useLanguage, usePageTitle } from '../i18n/useLanguage.js';
import { useFetchGetAllProductsQuery } from '../redux/features/product/productApi';
import { plainPhotosSmall } from '../utility/photoLayout.js';
import NotFound from './NotFound';

const filterClass = ({ isActive }) => `catalog-filter ${isActive ? 'is-active' : ''}`;

const Gallery = () => {
    const { t } = useLanguage();
    const { slug } = useParams();
    const { toItem, askLink } = usePhotoItems();
    const { data, error, isLoading, refetch } = useFetchGetAllProductsQuery();
    const category = slug && categoryFromSlug(slug);
    const title = t(`catalog.${category ? category.value : 'all'}`);
    usePageTitle(title);

    if (slug && !category) return <NotFound />;
    if (category && category.slug !== slug) return <Navigate to={`/products/${category.slug}`} replace />;

    const products = data?.products ?? [];
    const inCategory = (value) => products.filter((p) => p.category === value);
    const shown = category ? inCategory(category.value) : plainPhotosSmall(products);
    const filters = [
        { to: '/products', label: t('category.all'), count: products.length, end: true },
        ...CATEGORIES.map(({ value, slug: to }) => ({ to: `/products/${to}`, label: t(`category.${value}`), count: inCategory(value).length })),
    ];

    return (
        <div className="bg-ink text-white">
            <div className="page min-h-svh pb-24 pt-10 lg:pb-36 lg:pt-16">
                <Words key={title} as="h1" className="t-xl max-w-[7em]">{title}</Words>
                <nav aria-label={t('gallery.filter')} className="mb-8 mt-8 lg:mb-12 lg:mt-14">
                    <ul className="flex flex-wrap gap-x-7 gap-y-1">
                        {filters.map(({ to, label, count, end }) => (
                            <li key={to}>
                                <NavLink to={to} end={end} preventScrollReset className={filterClass}>
                                    {label}{data && <span className="ml-1.5 align-super text-sm font-medium tabular-nums [font-stretch:100%]">{count}</span>}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>

                {isLoading && <PhotoGridSkeleton />}
                {error && <LoadError error={error} onRetry={refetch} />}
                {data && (shown.length > 0 ? (
                    category?.value === 'product'
                        ? <ProductRows products={shown} />
                        : <PhotoGrid key={slug ?? 'all'} items={shown.map(toItem)} askLink={askLink} />
                ) : (
                    <div className="lead py-16">
                        <p>{t('gallery.empty')}</p>
                        {category && <Go to="/products" className="link mt-4 inline-block">{t('gallery.seeAll')}</Go>}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Gallery;
