import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { logout } from './features/auth/authSlice';

// `npm run dev` memakai backend lokal, hasil build memakai backend asli.
// VITE_API_URL bisa dipakai untuk menunjuk alamat lain.
const baseUrl = import.meta.env.VITE_API_URL
    || (import.meta.env.DEV ? 'http://localhost:3000' : 'https://jb-backend.vercel.app');

const rawQuery = fetchBaseQuery({
    baseUrl,
    timeout: 30000,
    prepareHeaders: (headers, { getState }) => {
        const token = getState().auth.token;
        if (token) headers.set('authorization', `Bearer ${token}`);
        return headers;
    },
});

// Token habis setelah satu jam. Begitu server menolaknya, sesi di browser ikut
// ditutup supaya admin diarahkan ke halaman login, bukan melihat data kosong.
export const baseQuery = async (args, api, extraOptions) => {
    const result = await rawQuery(args, api, extraOptions);
    if (result.error?.status === 401 && api.getState().auth.token) {
        api.dispatch(logout({ expired: true }));
    }
    return result;
};
