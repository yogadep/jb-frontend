import { useNavigate } from 'react-router-dom';
import AdminTitle from '../../components/AdminTitle';
import EntryForm from '../../components/EntryForm';
import { useLanguage } from '../../i18n/useLanguage.js';
import { useCreateProductMutation } from '../../redux/features/product/productApi';

const AddProduct = () => {
    const { t } = useLanguage();
    const navigate = useNavigate();
    const [create] = useCreateProductMutation();

    const submit = async (body) => {
        const result = await create(body);
        if (!result.error) navigate('/dashboard/product-manage', { state: { added: true } });
        return result;
    };

    return (
        <>
            <AdminTitle title={t('admin.addProduct')} />
            <EntryForm kind="product" onSubmit={submit} onCancel={() => navigate('/dashboard/product-manage')} />
        </>
    );
};

export default AddProduct;
