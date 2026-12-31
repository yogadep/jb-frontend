import { useState } from 'react';
import { useLanguage } from '../i18n/useLanguage.js';
import { errorKey } from '../utility/errorKey.js';
import Notice from './Notice';
import PasswordField from './PasswordField';

// Dipakai untuk daftar akun, tambah admin, dan ubah akun.
// `account` diisi saat mengubah: password boleh dikosongkan.
const AccountForm = ({ account, onSubmit, submitLabel, busyLabel, onCancel }) => {
    const { t } = useLanguage();
    const [form, setForm] = useState({ name: account?.name ?? '', email: account?.email ?? '', password: '' });
    const [error, setError] = useState(null);
    const [busy, setBusy] = useState(false);
    const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

    const submit = async (e) => {
        e.preventDefault();
        setBusy(true);
        setError(null);
        const { password, ...rest } = form;
        const result = await onSubmit({
            name: rest.name.trim(),
            email: rest.email.trim(),
            ...(password ? { password } : {}),
        });
        // Saat berhasil, komponen induk yang menutup atau pindah halaman
        if (result.error) {
            setError(result.error);
            setBusy(false);
        }
    };

    return (
        <form onSubmit={submit} className="max-w-md space-y-5">
            <div>
                <label htmlFor="a-name" className="label">{t('auth.name')}</label>
                <input id="a-name" required autoFocus autoComplete="off" className="field" value={form.name} onChange={set('name')} />
            </div>
            <div>
                <label htmlFor="a-email" className="label">{t('auth.email')}</label>
                <input id="a-email" type="email" required autoComplete="off" className="field" value={form.email} onChange={set('email')} />
            </div>
            <PasswordField
                id="a-password"
                label={t(account ? 'admin.newPassword' : 'auth.password')}
                hint={t('auth.passwordHint')}
                required={!account}
                minLength={5}
                autoComplete="new-password"
                value={form.password}
                onChange={set('password')}
            />
            {error && <Notice>{t(errorKey(error))}</Notice>}
            <div className="flex flex-wrap gap-3">
                <button type="submit" disabled={busy} className="btn-ink">{busy ? busyLabel : submitLabel}</button>
                {onCancel && <button type="button" onClick={onCancel} className="btn-line">{t('admin.cancel')}</button>}
            </div>
        </form>
    );
};

export default AccountForm;
