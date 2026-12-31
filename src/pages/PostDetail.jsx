import { useParams } from 'react-router-dom';
import { Go } from '../components/Go';
import LoadError from '../components/LoadError';
import Photo from '../components/Photo';
import Words from '../components/motion/Words';
import { useLanguage, usePageTitle } from '../i18n/useLanguage.js';
import { postApi, useFetchGetPostByIdQuery } from '../redux/features/post/postApi';

const PostDetail = () => {
    const { t, formatDate } = useLanguage();
    const { id } = useParams();
    const { data, error, isLoading, refetch } = useFetchGetPostByIdQuery(id);
    // Kalau datang dari beranda, isi post sudah ada di daftar, jadi halaman langsung lengkap
    const { listed } = postApi.endpoints.fetchGetAllPosts.useQueryState(undefined, {
        selectFromResult: (state) => ({ listed: state.data?.posts.find((p) => p._id === id) }),
    });
    const post = data?.post ?? listed;
    // ID ngawur dijawab 400 oleh API, ID yang tidak ada dijawab 404
    const missing = error?.status === 404 || error?.status === 400;
    usePageTitle(post?.title);

    return (
        <article className="page pb-24 pt-12 lg:min-h-[calc(100svh-var(--header))] lg:pb-32 lg:pt-16">
            {isLoading && !post && <p role="status" className="py-24">{t('common.loading')}</p>}
            {missing && <h1 className="t-md">{t('post.notFound')}</h1>}
            {error && !missing && <LoadError error={error} onRetry={refetch} />}
            {post && !missing && (
                <div className="lg:grid lg:grid-cols-[5fr_8fr] lg:grid-rows-[auto_1fr] lg:gap-x-14">
                    <div>
                        <Words as="h1" className="t-lg break-words lg:text-[clamp(3rem,5.6vw,6.5rem)]">{post.title}</Words>
                        <time dateTime={post.createdAt} className="mt-5 block text-muted">{t('post.published', { date: formatDate(post.createdAt) })}</time>
                    </div>
                    {/* Dari beranda: tanpa latar, supaya foto kartunya tetap terlihat sampai foto besarnya selesai diunduh */}
                    <div style={{ viewTransitionName: 'photo' }} className={`mt-10 aspect-[3/2] self-start overflow-hidden lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 ${listed ? '' : 'bg-ash'}`}>
                        <Photo src={post.image} alt="" eager sizes="(min-width: 1024px) 60vw, 100vw" className="size-full object-cover" />
                    </div>
                    <div className="lead mt-10 max-w-[38em] whitespace-pre-wrap break-words">{post.content.trim()}</div>
                </div>
            )}
            <Go to="/" className="link mt-14 inline-block">{t('post.back')}</Go>
        </article>
    );
};

export default PostDetail;
