import { useNavigate } from 'react-router-dom';
import AccountForm from '../../components/AccountForm';
import AdminTitle from '../../components/AdminTitle';
import { useLanguage } from '../../i18n/useLanguage.js';
import { useCreateAdminMutation } from '../../redux/features/auth/authApi';

const AddAdmin = () => {
    const { t } = useLanguage();
    const navigate = useNavigate();
    const [createAdmin] = useCreateAdminMutation();
    const back = (state) => navigate('/dashboard/manage-user', { state });

    const submit = async (data) => {
        const result = await createAdmin(data);
        if (!result.error) back({ added: true });
        return result;
    };

    return (
        <>
            <AdminTitle title={t('admin.addAdmin')} />
            <AccountForm onSubmit={submit} submitLabel={t('admin.save')} busyLabel={t('admin.saving')} onCancel={() => back()} />
        </>
    );
};

export default AddAdmin;
