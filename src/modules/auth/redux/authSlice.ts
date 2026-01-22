import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { AuthState, AuthUser } from './types/Auth';

const initialState: AuthState = {
  isAuthenticated: false,
  token: null,
  user: null,
  userEmail: null,
  status: 'idle',
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart(state) {
      state.status = 'loading';
      state.error = null;
    },
    loginSuccess(state, action: PayloadAction<{ user: AuthUser; token: string }>) {
      state.status = 'succeeded';
      state.isAuthenticated = true;
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.userEmail = action.payload.user.email;
      state.error = null;
    },
    loginFailure(state, action: PayloadAction<string>) {
      state.status = 'failed';
      state.error = action.payload;
      state.isAuthenticated = false;
      state.token = null;
      state.user = null;
    },
    logoutStart(state) {
      state.status = 'loading';
    },
    logoutSuccess(state) {
      state.isAuthenticated = false;
      state.token = null;
      state.user = null;
      state.userEmail = null;
      state.status = 'idle';
      state.error = null;
    },
    logoutFailure(state, action: PayloadAction<string>) {
      state.error = action.payload;
      state.status = 'failed';
    },
    getUserProfileStart(state) {
      state.status = 'loading';
      state.error = null;
    },
    getUserProfileSuccess(state, action: PayloadAction<AuthUser>) {
      state.user = action.payload;
      state.userEmail = action.payload.email;
      state.status = 'succeeded';
    },
    getUserProfileFailure(state, action: PayloadAction<string>) {
      state.error = action.payload;
      state.status = 'failed';
    },
    updateUserProfileStart(state) {
      state.status = 'loading';
      state.error = null;
    },
    updateUserProfileSuccess(state, action: PayloadAction<AuthUser>) {
      state.user = action.payload;
      state.userEmail = action.payload.email;
      state.status = 'succeeded';
    },
    updateUserProfileFailure(state, action: PayloadAction<string>) {
      state.error = action.payload;
      state.status = 'failed';
    },
    // Helper to restore session from localStorage on app init
    restoreSession(state, action: PayloadAction<{ user: AuthUser; token: string }>) {
      state.isAuthenticated = true;
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.userEmail = action.payload.user.email;
      state.status = 'succeeded';
    },
  },
});

export const {
  loginStart,
  loginSuccess,
  loginFailure,
  logoutStart,
  logoutSuccess,
  logoutFailure,
  getUserProfileStart,
  getUserProfileSuccess,
  getUserProfileFailure,
  updateUserProfileStart,
  updateUserProfileSuccess,
  updateUserProfileFailure,
  restoreSession,
} = authSlice.actions;

export default authSlice.reducer;


