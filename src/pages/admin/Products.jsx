import { useState } from 'react';
import AdminTitle from '../../components/AdminTitle';
import EntryList from '../../components/EntryList';
import LoadError from '../../components/LoadError';
import { CATEGORIES } from '../../data/categories.js';
import { useLanguage } from '../../i18n/useLanguage.js';
import { useDeleteProductMutation, useFetchGetAllProductsQuery, useUpdateProductMutation } from '../../redux/features/product/productApi';

const Products = () => {
    const { t } = useLanguage();
    const { data, error, isLoading, refetch } = useFetchGetAllProductsQuery();
    const [updateProduct] = useUpdateProductMutation();
    const [deleteProduct] = useDeleteProductMutation();
    const [category, setCategory] = useState('all');

    return (
        <>
            <AdminTitle title={t('admin.products')} addLabel={t('admin.addProduct')} addTo="/dashboard/upload-product" />
            <label htmlFor="filter" className="label">{t('admin.category')}</label>
            <select id="filter" className="field mb-8 max-w-xs" value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="all">{t('category.all')}</option>
                {CATEGORIES.map(({ value }) => <option key={value} value={value}>{t(`category.${value}`)}</option>)}
            </select>
            {isLoading && <p role="status">{t('common.loading')}</p>}
            {error && <LoadError error={error} onRetry={refetch} />}
            {data && (
                <EntryList
                    kind="product"
                    entries={category === 'all' ? data.products : data.products.filter((p) => p.category === category)}
                    empty={t('admin.noProducts')}
                    editTitle={t('admin.editProduct')}
                    nameOf={(product) => product.name}
                    detailOf={(product) => t(`category.${product.category}`)}
                    onUpdate={updateProduct}
                    onDelete={deleteProduct}
                />
            )}
        </>
    );
};

export default Products;
