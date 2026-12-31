import { useEffect, useState } from 'react';
import { CATEGORIES } from '../data/categories.js';
import { useLanguage } from '../i18n/useLanguage.js';
import { errorKey } from '../utility/errorKey.js';
import { photoUrl } from '../utility/photo.js';
import Notice from './Notice';

const MAX_SIZE = 4 * 1024 * 1024; // sama dengan batas di backend
const TYPES = ['image/jpeg', 'image/png'];

const FIELDS = {
    post: [
        { name: 'title', label: 'admin.title', max: 150 },
        { name: 'content', label: 'admin.content', rows: 10, min: 5, max: 20000 },
    ],
    product: [
        { name: 'name', label: 'admin.name', max: 150 },
        { name: 'category', label: 'admin.category', options: CATEGORIES },
        { name: 'description', label: 'admin.description', rows: 3, max: 2000 },
    ],
};

const imageProblem = (file) => {
    if (!TYPES.includes(file.type)) return 'admin.imageType';
    if (file.size > MAX_SIZE) return 'admin.imageSize';
    return null;
};

// Form untuk menambah atau mengubah post dan foto galeri. `entry` diisi saat mengubah.
const EntryForm = ({ kind, entry, onSubmit, onCancel }) => {
    const { t } = useLanguage();
    const fields = FIELDS[kind];
    const [values, setValues] = useState(() =>
        Object.fromEntries(fields.map((f) => [f.name, entry?.[f.name] ?? (f.options ? f.options[0].value : '')])));
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [problem, setProblem] = useState(null);
    const [busy, setBusy] = useState(false);

    useEffect(() => {
        if (!file) return undefined;
        const url = URL.createObjectURL(file);
        setPreview(url);
        return () => {
            URL.revokeObjectURL(url);
            setPreview(null);
        };
    }, [file]);

    const chooseFile = (e) => {
        const next = e.target.files[0] ?? null;
        const issue = next && imageProblem(next);
        setProblem(issue);
        setFile(issue ? null : next);
        if (issue) e.target.value = '';
    };

    const submit = async (e) => {
        e.preventDefault();
        if (!file && !entry) {
            setProblem('admin.imageRequired');
            return;
        }
        const body = new FormData();
        fields.forEach(({ name }) => body.append(name, values[name].trim()));
        if (file) body.append('image', file);

        setBusy(true);
        setProblem(null);
        const result = await onSubmit(body);
        // Saat berhasil, komponen induk yang menutup atau pindah halaman
        if (result.error) {
            setProblem(errorKey(result.error));
            setBusy(false);
        }
    };

    const shown = preview ?? (entry && photoUrl(entry.image, 800));

    return (
        <form onSubmit={submit} className="max-w-2xl space-y-5">
            {fields.map(({ name, label, rows, options, min, max }) => {
                const props = {
                    id: `e-${name}`,
                    required: true,
                    className: 'field',
                    value: values[name],
                    onChange: (e) => setValues((v) => ({ ...v, [name]: e.target.value })),
                };
                return (
                    <div key={name}>
                        <label htmlFor={props.id} className="label">{t(label)}</label>
                        {options && (
                            <select {...props}>
                                {options.map(({ value }) => <option key={value} value={value}>{t(`category.${value}`)}</option>)}
                            </select>
                        )}
                        {rows && <textarea {...props} rows={rows} minLength={min} maxLength={max} />}
                        {!options && !rows && <input {...props} maxLength={max} />}
                    </div>
                );
            })}
            <div>
                <label htmlFor="e-image" className="label">{t('admin.image')}</label>
                <input
                    id="e-image"
                    type="file"
                    accept={TYPES.join()}
                    onChange={chooseFile}
                    aria-describedby="e-image-hint"
                    className="block w-full file:mr-4 file:min-h-11 file:cursor-pointer file:border-2 file:border-solid file:border-ink file:bg-white file:px-4 file:font-semibold hover:file:bg-ash"
                />
                <p id="e-image-hint" className="mt-1.5 text-sm text-muted">
                    {t('admin.imageHint')}. {entry && t('admin.imageKeep')}
                </p>
                {shown && <img src={shown} alt="" className="mt-4 max-h-64 max-w-full" />}
            </div>
            {problem && <Notice>{t(problem)}</Notice>}
            <div className="flex flex-wrap gap-3">
                <button type="submit" disabled={busy} className="btn-ink">{t(busy ? 'admin.saving' : 'admin.save')}</button>
                {onCancel && <button type="button" onClick={onCancel} className="btn-line">{t('admin.cancel')}</button>}
            </div>
        </form>
    );
};

export default EntryForm;
