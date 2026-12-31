import { useNavigate } from 'react-router-dom';
import AdminTitle from '../../components/AdminTitle';
import EntryForm from '../../components/EntryForm';
import { useLanguage } from '../../i18n/useLanguage.js';
import { useCreatePostMutation } from '../../redux/features/post/postApi';

const AddPost = () => {
    const { t } = useLanguage();
    const navigate = useNavigate();
    const [create] = useCreatePostMutation();

    const submit = async (body) => {
        const result = await create(body);
        if (!result.error) navigate('/dashboard/post-manage', { state: { added: true } });
        return result;
    };

    return (
        <>
            <AdminTitle title={t('admin.addPost')} />
            <EntryForm kind="post" onSubmit={submit} onCancel={() => navigate('/dashboard/post-manage')} />
        </>
    );
};

export default AddPost;
