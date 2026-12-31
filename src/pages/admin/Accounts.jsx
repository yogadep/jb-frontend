import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import AccountForm from '../../components/AccountForm';
import AdminTitle from '../../components/AdminTitle';
import LoadError from '../../components/LoadError';
import Modal from '../../components/Modal';
import Notice from '../../components/Notice';
import { useLanguage } from '../../i18n/useLanguage.js';
import {
    useDeleteAdminMutation,
    useDeleteUserMutation,
    useGetAdminsQuery,
    useGetUsersQuery,
    useUpdateAdminMutation,
    useUpdateUserMutation,
} from '../../redux/features/auth/authApi';
import { errorKey } from '../../utility/errorKey.js';

const AccountSection = ({ title, query, accounts, onEdit, onDelete, lastOneStays }) => {
    const { t } = useLanguage();
    return (
        <section className="mt-10 first-of-type:mt-0">
            <h2 className="t-sm mb-4">{title}</h2>
            {query.isLoading && <p role="status">{t('common.loading')}</p>}
            {query.error && <LoadError error={query.error} onRetry={query.refetch} />}
            {accounts?.length === 0 && <p className="bg-ash p-6">{t('admin.noAccounts')}</p>}
            {accounts?.length > 0 && (
                <ul className="divide-y divide-line border-y border-line">
                    {accounts.map((account) => (
                        <li key={account._id} className="flex flex-wrap items-center gap-x-5 gap-y-1 py-3">
                            <div className="min-w-0 flex-1 basis-52">
                                <p className="break-words font-semibold">{account.name}</p>
                                <p className="break-words text-sm text-muted">{account.email}</p>
                            </div>
                            <button type="button" onClick={() => onEdit(account)} className="min-h-11"><span className="link">{t('admin.edit')}</span></button>
                            <button
                                type="button"
                                onClick={() => onDelete(account)}
                                disabled={lastOneStays && accounts.length === 1}
                                title={lastOneStays && accounts.length === 1 ? t('admin.lastAdmin') : undefined}
                                className="min-h-11 text-danger disabled:text-smoke"
                            >
                                <span className="link">{t('admin.remove')}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
};

const Accounts = () => {
    const { t } = useLanguage();
    const { state } = useLocation();
    const admins = useGetAdminsQuery();
    const users = useGetUsersQuery();
    const [updateAdmin] = useUpdateAdminMutation();
    const [updateUser] = useUpdateUserMutation();
    const [deleteAdmin] = useDeleteAdminMutation();
    const [deleteUser] = useDeleteUserMutation();
    const [editing, setEditing] = useState(null); // { account, update }
    const [notice, setNotice] = useState(state?.added ? { tone: 'success', text: 'admin.added' } : null);

    const remove = (mutate) => async (account) => {
        if (!window.confirm(t('admin.confirmRemove', { name: account.name }))) return;
        const { error } = await mutate(account._id);
        setNotice(error ? { tone: 'error', text: errorKey(error) } : { tone: 'success', text: 'admin.removed' });
    };

    const save = async (data) => {
        const result = await editing.update({ id: editing.account._id, ...data });
        if (!result.error) {
            setEditing(null);
            setNotice({ tone: 'success', text: 'admin.saved' });
        }
        return result;
    };

    return (
        <>
            <AdminTitle title={t('admin.accounts')} addLabel={t('admin.addAdmin')} addTo="/dashboard/admin-register" />
            {notice && <div className="mb-6"><Notice tone={notice.tone}>{t(notice.text)}</Notice></div>}
            <AccountSection
                title={t('admin.admins')}
                query={admins}
                accounts={admins.data?.admins}
                onEdit={(account) => setEditing({ account, update: updateAdmin })}
                onDelete={remove(deleteAdmin)}
                lastOneStays
            />
            <AccountSection
                title={t('admin.users')}
                query={users}
                accounts={users.data?.users}
                onEdit={(account) => setEditing({ account, update: updateUser })}
                onDelete={remove(deleteUser)}
            />
            {editing && (
                <Modal title={editing.account.name} onClose={() => setEditing(null)}>
                    <AccountForm
                        account={editing.account}
                        onSubmit={save}
                        submitLabel={t('admin.save')}
                        busyLabel={t('admin.saving')}
                        onCancel={() => setEditing(null)}
                    />
                </Modal>
            )}
        </>
    );
};

export default Accounts;
