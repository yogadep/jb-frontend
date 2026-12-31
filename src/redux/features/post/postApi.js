import { createApi } from '@reduxjs/toolkit/query/react';
import { newestFirst } from '../../../utility/newestFirst.js';
import { baseQuery } from '../../baseQuery';

export const postApi = createApi({
    reducerPath: 'postApi',
    baseQuery,
    tagTypes: ['Posts'],
    endpoints: (builder) => ({
        fetchGetAllPosts: builder.query({
            query: () => '/posts',
            transformResponse: ({ posts }) => ({ posts: newestFirst(posts) }),
            providesTags: ['Posts'],
        }),
        fetchGetPostById: builder.query({
            query: (id) => `/posts/${id}`,
            providesTags: ['Posts'],
        }),
        // `body` berupa FormData karena ada upload foto
        createPost: builder.mutation({
            query: (body) => ({ url: '/posts', method: 'POST', body }),
            invalidatesTags: ['Posts'],
        }),
        updatePost: builder.mutation({
            query: ({ id, body }) => ({ url: `/posts/${id}`, method: 'PUT', body }),
            invalidatesTags: ['Posts'],
        }),
        deletePost: builder.mutation({
            query: (id) => ({ url: `/posts/${id}`, method: 'DELETE' }),
            invalidatesTags: ['Posts'],
        }),
    }),
});

export const {
    useFetchGetAllPostsQuery,
    useFetchGetPostByIdQuery,
    useCreatePostMutation,
    useUpdatePostMutation,
    useDeletePostMutation,
} = postApi;
