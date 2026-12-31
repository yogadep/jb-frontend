import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';
import AuthPage from '../../components/AuthPage';
import Notice from '../../components/Notice';
import PasswordField from '../../components/PasswordField';
import { useLanguage, usePageTitle } from '../../i18n/useLanguage.js';
import { useLoginMutation } from '../../redux/features/auth/authApi';
import { signedIn } from '../../redux/features/auth/authSlice';
import { errorKey } from '../../utility/errorKey.js';

const Login = () => {
    const { t } = useLanguage();
    usePageTitle(t('auth.loginTitle'));
    const dispatch = useDispatch();
    const { state } = useLocation();
    const { admin, user, expired } = useSelector((s) => s.auth);
    const [form, setForm] = useState({ email: '', password: '' });
    const [login, { isLoading, error }] = useLoginMutation();
    const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

    if (admin) return <Navigate to={state?.from ?? '/dashboard'} replace />;
    if (user) return <Navigate to="/" replace />;

    const submit = async (e) => {
        e.preventDefault();
        const result = await login({ ...form, email: form.email.trim() });
        if (result.data) dispatch(signedIn(result.data));
    };

    return (
        <AuthPage title={t('auth.loginTitle')}>
            <form onSubmit={submit} className="space-y-5">
                {state?.registered && !error && <Notice tone="success">{t('auth.registered')}</Notice>}
                {expired && !error && <Notice>{t('error.session')}</Notice>}
                <div>
                    <label htmlFor="email" className="label">{t('auth.email')}</label>
                    <input id="email" type="email" required autoFocus autoComplete="username" className="field" value={form.email} onChange={set('email')} />
                </div>
                <PasswordField id="password" label={t('auth.password')} required autoComplete="current-password" value={form.password} onChange={set('password')} />
                {error && <Notice>{t(error.status === 400 ? 'auth.wrong' : errorKey(error))}</Notice>}
                <button type="submit" disabled={isLoading} className="btn-ink">{t(isLoading ? 'auth.loggingIn' : 'auth.login')}</button>
            </form>
        </AuthPage>
    );
};

export default Login;
