import { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage.js';

const Modal = ({ title, onClose, children }) => {
    const { t } = useLanguage();
    const ref = useRef(null);
    const titleId = useId();

    useEffect(() => {
        const dialog = ref.current;
        dialog.showModal();
        return () => dialog.close();
    }, []);

    return (
        <dialog
            ref={ref}
            aria-labelledby={titleId}
            onCancel={(e) => { e.preventDefault(); onClose(); }}
            className="max-h-[92dvh] w-[min(44rem,94vw)] overflow-y-auto bg-white p-6 text-ink backdrop:bg-black/75 sm:p-8"
        >
            <div className="mb-6 flex items-start justify-between gap-4">
                <h2 id={titleId} className="t-sm">{title}</h2>
                <button type="button" onClick={onClose} aria-label={t('lightbox.close')} className="-mr-2 -mt-2 grid size-11 shrink-0 place-items-center hover:bg-ash">
                    <X aria-hidden="true" />
                </button>
            </div>
            {children}
        </dialog>
    );
};

export default Modal;
