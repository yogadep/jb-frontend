import AdminTitle from '../../components/AdminTitle';
import EntryList from '../../components/EntryList';
import LoadError from '../../components/LoadError';
import { useLanguage } from '../../i18n/useLanguage.js';
import { useDeletePostMutation, useFetchGetAllPostsQuery, useUpdatePostMutation } from '../../redux/features/post/postApi';

const Posts = () => {
    const { t } = useLanguage();
    const { data, error, isLoading, refetch } = useFetchGetAllPostsQuery();
    const [updatePost] = useUpdatePostMutation();
    const [deletePost] = useDeletePostMutation();

    return (
        <>
            <AdminTitle title={t('admin.posts')} addLabel={t('admin.addPost')} addTo="/dashboard/upload-post" />
            {isLoading && <p role="status">{t('common.loading')}</p>}
            {error && <LoadError error={error} onRetry={refetch} />}
            {data && (
                <EntryList
                    kind="post"
                    entries={data.posts}
                    empty={t('admin.noPosts')}
                    editTitle={t('admin.editPost')}
                    nameOf={(post) => post.title}
                    onUpdate={updatePost}
                    onDelete={deletePost}
                />
            )}
        </>
    );
};

export default Posts;
