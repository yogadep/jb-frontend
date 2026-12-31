import { Go } from '../components/Go';
import Words from '../components/motion/Words';
import { useLanguage, usePageTitle } from '../i18n/useLanguage.js';

const NotFound = () => {
    const { t } = useLanguage();
    usePageTitle(t('error.pageTitle'));
    return (
        <div className="page py-24 lg:py-40">
            <Words as="h1" className="t-lg max-w-[7em]">{t('error.pageTitle')}</Words>
            <p className="lead mt-6 max-w-prose">{t('error.pageText')}</p>
            <Go to="/" className="btn-ink -ml-2 mt-10">{t('error.home')}</Go>
        </div>
    );
};

export default NotFound;
