import { useLanguage } from '../i18n/useLanguage.js';
import { errorKey } from '../utility/errorKey.js';

const LoadError = ({ error, onRetry }) => {
    const { t } = useLanguage();
    return (
        <div role="alert" className="border-t-2 border-current py-6">
            <p className="lead max-w-prose">{t(errorKey(error))}</p>
            <button type="button" onClick={onRetry} className="link mt-3">{t('common.retry')}</button>
        </div>
    );
};

export default LoadError;
