import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../../baseQuery";

const baseApi = createApi({
    reducerPath: 'baseApi',
    baseQuery,
    tagTypes: ['Admins', 'Users'],
    endpoints: (builder) => ({
        login: builder.mutation({
            query: (credentials) => ({ url: '/auth', method: 'POST', body: credentials }),
        }),

        // Admin endpoints
        getAdmins: builder.query({
            query: () => '/admin',
            providesTags: ['Admins'],
        }),
        createAdmin: builder.mutation({
            query: (body) => ({ url: '/admin', method: 'POST', body }),
            invalidatesTags: ['Admins'],
        }),
        updateAdmin: builder.mutation({
            query: ({ id, ...body }) => ({ url: `/admin/${id}`, method: 'PUT', body }),
            invalidatesTags: ['Admins'],
        }),
        deleteAdmin: builder.mutation({
            query: (id) => ({ url: `/admin/${id}`, method: 'DELETE' }),
            invalidatesTags: ['Admins'],
        }),

        // User endpoints
        getUsers: builder.query({
            query: () => '/user',
            providesTags: ['Users'],
        }),
        createUser: builder.mutation({
            query: (body) => ({ url: '/user', method: 'POST', body }),
            invalidatesTags: ['Users'],
        }),
        updateUser: builder.mutation({
            query: ({ id, ...body }) => ({ url: `/user/${id}`, method: 'PUT', body }),
            invalidatesTags: ['Users'],
        }),
        deleteUser: builder.mutation({
            query: (id) => ({ url: `/user/${id}`, method: 'DELETE' }),
            invalidatesTags: ['Users'],
        }),
    }),
});

export const {
    useLoginMutation,
    useGetAdminsQuery,
    useCreateAdminMutation,
    useUpdateAdminMutation,
    useDeleteAdminMutation,
    useGetUsersQuery,
    useCreateUserMutation,
    useUpdateUserMutation,
    useDeleteUserMutation,
} = baseApi;

export default baseApi;
