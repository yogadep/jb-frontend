import { useState } from 'react';
import { useLanguage } from '../i18n/useLanguage.js';

const PasswordField = ({ id, label, hint, ...input }) => {
    const { t } = useLanguage();
    const [visible, setVisible] = useState(false);
    return (
        <div>
            <label htmlFor={id} className="label">{label}</label>
            <div className="relative">
                <input id={id} type={visible ? 'text' : 'password'} aria-describedby={hint && `${id}-hint`} className="field pr-32" {...input} />
                <button type="button" onClick={() => setVisible((v) => !v)} className="absolute inset-y-0 right-0 px-4 text-sm font-semibold underline underline-offset-4">
                    {t(visible ? 'auth.hide' : 'auth.show')}
                </button>
            </div>
            {hint && <p id={`${id}-hint`} className="mt-1.5 text-sm text-muted">{hint}</p>}
        </div>
    );
};

export default PasswordField;
