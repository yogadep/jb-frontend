import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n/useLanguage.js';
import { errorKey } from '../utility/errorKey.js';
import EntryForm from './EntryForm';
import Modal from './Modal';
import Notice from './Notice';
import Photo from './Photo';

// Daftar post atau foto galeri dengan tombol ubah dan hapus.
const EntryList = ({ kind, entries, empty, editTitle, nameOf, detailOf, onUpdate, onDelete }) => {
    const { t, formatDate } = useLanguage();
    const { state } = useLocation();
    const [editing, setEditing] = useState(null);
    const [deleting, setDeleting] = useState(null);
    const [notice, setNotice] = useState(state?.added ? { tone: 'success', text: 'admin.added' } : null);

    const remove = async (entry) => {
        if (!window.confirm(t('admin.confirmRemove', { name: nameOf(entry) }))) return;
        setDeleting(entry._id);
        const { error } = await onDelete(entry._id);
        setDeleting(null);
        setNotice(error ? { tone: 'error', text: errorKey(error) } : { tone: 'success', text: 'admin.removed' });
    };

    const save = async (body) => {
        const result = await onUpdate({ id: editing._id, body });
        if (!result.error) {
            setEditing(null);
            setNotice({ tone: 'success', text: 'admin.saved' });
        }
        return result;
    };

    return (
        <>
            {notice && <div className="mb-6"><Notice tone={notice.tone}>{t(notice.text)}</Notice></div>}
            {entries.length === 0 ? (
                <p className="bg-ash p-8">{empty}</p>
            ) : (
                <ul className="divide-y divide-line border-y border-line">
                    {entries.map((entry) => (
                        <li key={entry._id} className="flex flex-wrap items-center gap-x-5 gap-y-3 py-4">
                            <Photo src={entry.image} alt="" sizes="120px" className="aspect-[3/2] w-28 shrink-0 object-cover text-xs" />
                            <div className="min-w-0 flex-1 basis-40">
                                <p className="break-words font-semibold">{nameOf(entry)}</p>
                                <p className="text-sm text-muted">{[detailOf?.(entry), formatDate(entry.createdAt)].filter(Boolean).join(', ')}</p>
                            </div>
                            <div className="flex gap-5">
                                <button type="button" onClick={() => setEditing(entry)} className="min-h-11"><span className="link">{t('admin.edit')}</span></button>
                                <button type="button" onClick={() => remove(entry)} disabled={deleting === entry._id} className="min-h-11 text-danger disabled:opacity-50"><span className="link">{t('admin.remove')}</span></button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
            {editing && (
                <Modal title={editTitle} onClose={() => setEditing(null)}>
                    <EntryForm kind={kind} entry={editing} onSubmit={save} onCancel={() => setEditing(null)} />
                </Modal>
            )}
        </>
    );
};

export default EntryList;
