import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "auth";
const EMPTY = { user: null, admin: null, token: null, expired: false };

const publicFields = (account) =>
    account ? { _id: account._id, name: account.name, email: account.email } : null;

// Versi lama menyimpan hash password di sini, jadi hanya kolom yang perlu yang dibaca.
const load = () => {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        if (!saved?.token) return EMPTY;
        const state = { user: publicFields(saved.user), admin: publicFields(saved.admin), token: saved.token };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        return { ...state, expired: false };
    } catch {
        return EMPTY;
    }
};

const authSlice = createSlice({
    name: "auth",
    initialState: load,
    reducers: {
        signedIn: (state, { payload }) => {
            const next = {
                user: publicFields(payload.user),
                admin: publicFields(payload.admin),
                token: payload.token,
            };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
            return { ...next, expired: false };
        },
        logout: (state, { payload }) => {
            localStorage.removeItem(STORAGE_KEY);
            // Cookie dari versi lama
            document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
            return { ...EMPTY, expired: Boolean(payload?.expired) };
        },
    },
});

export const { signedIn, logout } = authSlice.actions;
export default authSlice.reducer;
