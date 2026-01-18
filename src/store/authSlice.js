import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    user: null,
    status: "idle", // 'idle' | 'loading' | 'authenticated' | 'unauthenticated' | 'error'
    error: null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setUser(state, action) {
            state.user = action.payload;
            state.status = action.payload ? "authenticated" : "unauthenticated";
        },
    },
});

export const { setUser } = authSlice.actions;

export default authSlice.reducer;
