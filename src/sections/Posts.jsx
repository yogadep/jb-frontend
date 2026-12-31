import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useViewTransitionState } from 'react-router-dom';
import { Go } from '../components/Go';
import LoadError from '../components/LoadError';
import Photo from '../components/Photo';
import Wipe from '../components/motion/Wipe';
import Words from '../components/motion/Words';
import { useLanguage } from '../i18n/useLanguage.js';
import { useFetchGetAllPostsQuery } from '../redux/features/post/postApi';

const GRID = 'grid gap-x-4 gap-y-12 sm:grid-cols-3 lg:gap-x-8 lg:gap-y-20';

const Card = ({ post, column }) => {
    const { formatDate } = useLanguage();
    const to = `/posts/${post._id}`;
    // Saat diklik, foto kartu ini membesar menjadi foto di halaman post
    const moving = useViewTransitionState(to);
    return (
        <Go to={to} className="group block">
            <Wipe ratio={0.8} delay={column * 130} className="aspect-[4/5]">
                <span className="block size-full overflow-hidden" style={{ viewTransitionName: moving ? 'photo' : undefined }}>
                    <Photo src={post.image} alt="" sizes="(min-width: 640px) 60vw, 150vw" className="photo-zoom size-full object-cover" />
                </span>
            </Wipe>
            <h3 className="t-sm mt-5"><span className="link-inner">{post.title}</span></h3>
            <time dateTime={post.createdAt} className="mt-1.5 block text-muted">{formatDate(post.createdAt)}</time>
        </Go>
    );
};

const Posts = () => {
    const { t } = useLanguage();
    const { data, error, isLoading, refetch } = useFetchGetAllPostsQuery();
    const still = useReducedMotion();
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    // Ketiga kolom naik dengan kecepatan berbeda
    const first = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [0, 0]);
    const second = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [110, -50]);
    const third = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [220, -100]);
    const posts = data?.posts ?? [];
    if (data && posts.length === 0) return null;

    return (
        <section ref={ref} className="overflow-hidden bg-white">
            <div className="page py-24 lg:py-40">
                <Words className="t-lg mb-12 max-w-[8.4em] lg:mb-20">{t('home.posts')}</Words>
                {error && <LoadError error={error} onRetry={refetch} />}
                {isLoading && (
                    <div aria-hidden="true" className={GRID}>
                        {[0, 1, 2].map((i) => <div key={i} className="aspect-[4/5] animate-pulse bg-ash" />)}
                    </div>
                )}
                <ul className={GRID}>
                    {posts.map((post, i) => (
                        <li key={post._id}>
                            <motion.div style={{ '--y': [first, second, third][i % 3] }} className="column-drift">
                                <Card post={post} column={i % 3} />
                            </motion.div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default Posts;
