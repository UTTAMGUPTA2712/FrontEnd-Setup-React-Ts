import { createSlice } from '@reduxjs/toolkit';

interface SessionType {
    isLoggedIn: boolean,
}

const initialState: SessionType = {
    isLoggedIn: false,
};

export const sessionSlice = createSlice({
    name: 'session',
    initialState,
    reducers: {
        setSession: (state, action) => {
            state.isLoggedIn = !!action.payload;
        },

        clearSession: (state) => {
            state.isLoggedIn = false;
        }
    }
});

export const { clearSession, setSession } = sessionSlice.actions;
export default sessionSlice.reducer;
