import CatalogBlades from '../components/CatalogBlades';
import { Go } from '../components/Go';
import Words from '../components/motion/Words';
import { useLanguage } from '../i18n/useLanguage.js';

const Catalogs = () => {
    const { t } = useLanguage();
    return (
        <section className="overflow-hidden bg-ink pt-20 text-white lg:pt-28">
            <CatalogBlades>
                <div className="catalogs-head">
                    <Words className="[line-height:0.88]">{t('catalog.all')}</Words>
                    <Go to="/products" className="link mt-5 inline-block text-[1.0625rem] leading-relaxed">{t('home.catalogs')}</Go>
                </div>
            </CatalogBlades>
        </section>
    );
};

export default Catalogs;
