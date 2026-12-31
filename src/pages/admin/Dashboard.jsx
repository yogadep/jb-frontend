import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import LoadError from '../../components/LoadError';
import { useLanguage } from '../../i18n/useLanguage.js';
import { useGetAdminsQuery, useGetUsersQuery } from '../../redux/features/auth/authApi';
import { useFetchGetAllPostsQuery } from '../../redux/features/post/postApi';
import { useFetchGetAllProductsQuery } from '../../redux/features/product/productApi';
import Chart from './Chart';

const Dashboard = () => {
    const { t } = useLanguage();
    const { admin } = useSelector((state) => state.auth);
    const admins = useGetAdminsQuery();
    const users = useGetUsersQuery();
    const posts = useFetchGetAllPostsQuery();
    const products = useFetchGetAllProductsQuery();
    const failed = [admins, users, posts, products].find((q) => q.error);

    const counts = [
        { label: t('admin.countProducts'), value: products.data?.products.length, to: 'product-manage' },
        { label: t('admin.countPosts'), value: posts.data?.posts.length, to: 'post-manage' },
        { label: t('admin.countUsers'), value: users.data?.users.length, to: 'manage-user' },
        { label: t('admin.countAdmins'), value: admins.data?.admins.length, to: 'manage-user' },
    ];

    return (
        <>
            <h1 className="t-md">{t('admin.hello', { name: admin?.name ?? 'Admin' })}</h1>
            <div className="mt-6 flex flex-wrap gap-3">
                <Link to="upload-product" className="btn-ink">{t('admin.addProduct')}</Link>
                <Link to="upload-post" className="btn-line">{t('admin.addPost')}</Link>
            </div>
            {failed && <div className="mt-8"><LoadError error={failed.error} onRetry={failed.refetch} /></div>}
            <ul className="mt-10 grid grid-cols-2 gap-px bg-line ring-1 ring-line xl:grid-cols-4">
                {counts.map(({ label, value, to }) => (
                    <li key={label}>
                        <Link to={to} className="block h-full bg-white p-5 hover:bg-ash">
                            <span className="t-md block font-semibold tabular-nums [font-stretch:62%]">{value ?? '–'}</span>
                            <span className="text-muted">{label}</span>
                        </Link>
                    </li>
                ))}
            </ul>
            <Chart posts={posts.data?.posts} products={products.data?.products} />
        </>
    );
};

export default Dashboard;
