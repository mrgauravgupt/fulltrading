import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { IAuthState, ISessionData } from '../../types';

const initialState: IAuthState = {
  isAuthenticated: false,
  requestToken: null,
  accessToken: null,
  userId: null,
  userName: null,
  userEmail: null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Set request token from OAuth callback
    setRequestToken: (state, action: PayloadAction<string>) => {
      state.requestToken = action.payload;
      state.error = null;
    },

    // Set loading state
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    // Set session data after successful authentication
    setSession: (state, action: PayloadAction<ISessionData>) => {
      state.isAuthenticated = true;
      state.accessToken = action.payload.access_token;
      state.userId = action.payload.user_id;
      state.userName = action.payload.user_name;
      state.userEmail = action.payload.email;
      state.loading = false;
      state.error = null;
    },

    // Set authentication error
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },

    // Clear error
    clearError: (state) => {
      state.error = null;
    },

    // Logout
    logout: (state) => {
      state.isAuthenticated = false;
      state.requestToken = null;
      state.accessToken = null;
      state.userId = null;
      state.userName = null;
      state.userEmail = null;
      state.loading = false;
      state.error = null;
    },

    // Restore session from localStorage
    restoreSession: (state, action: PayloadAction<Partial<IAuthState>>) => {
      return { ...state, ...action.payload };
    },
  },
});

export const {
  setRequestToken,
  setLoading,
  setSession,
  setError,
  clearError,
  logout,
  restoreSession,
} = authSlice.actions;

export default authSlice.reducer;