import { useNavigate } from 'react-router-dom';
import AccountForm from '../../components/AccountForm';
import AuthPage from '../../components/AuthPage';
import { Go } from '../../components/Go';
import { useLanguage, usePageTitle } from '../../i18n/useLanguage.js';
import { useCreateUserMutation } from '../../redux/features/auth/authApi';

const Register = () => {
    const { t } = useLanguage();
    usePageTitle(t('auth.registerTitle'));
    const navigate = useNavigate();
    const [createUser] = useCreateUserMutation();

    const submit = async (data) => {
        const result = await createUser(data);
        if (!result.error) navigate('/login', { state: { registered: true } });
        return result;
    };

    return (
        <AuthPage title={t('auth.registerTitle')}>
            <AccountForm onSubmit={submit} submitLabel={t('auth.register')} busyLabel={t('auth.registering')} />
            <Go to="/login" className="link mt-6 inline-block">{t('auth.haveAccount')}</Go>
        </AuthPage>
    );
};

export default Register;
