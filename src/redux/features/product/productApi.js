import { createApi } from '@reduxjs/toolkit/query/react';
import { newestFirst } from '../../../utility/newestFirst.js';
import { baseQuery } from '../../baseQuery';

export const productApi = createApi({
    reducerPath: 'productApi',
    baseQuery,
    tagTypes: ['Product'],
    endpoints: (builder) => ({
        fetchGetAllProducts: builder.query({
            query: () => '/product',
            transformResponse: ({ products }) => ({ products: newestFirst(products) }),
            providesTags: ['Product'],
        }),
        // `body` berupa FormData karena ada upload foto
        createProduct: builder.mutation({
            query: (body) => ({ url: '/product', method: 'POST', body }),
            invalidatesTags: ['Product'],
        }),
        updateProduct: builder.mutation({
            query: ({ id, body }) => ({ url: `/product/${id}`, method: 'PUT', body }),
            invalidatesTags: ['Product'],
        }),
        deleteProduct: builder.mutation({
            query: (id) => ({ url: `/product/${id}`, method: 'DELETE' }),
            invalidatesTags: ['Product'],
        }),
    }),
});

export const {
    useFetchGetAllProductsQuery,
    useCreateProductMutation,
    useUpdateProductMutation,
    useDeleteProductMutation,
} = productApi;

export default productApi;
