import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { loadFromStorage } from '../../utils/storage';

const savedAuth = loadFromStorage('rtk_ecom_auth', {
  user: null,
  token: null,
  rememberMe: true
});

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async ({ username, password, rememberMe = true }, { rejectWithValue }) => {
    await new Promise((resolve) => setTimeout(resolve, 400));

    if (!username || !username.trim()) {
      return rejectWithValue('Username or email is required.');
    }
    if (!password || password.trim().length < 4) {
      return rejectWithValue('Password must be at least 4 characters.');
    }

    const cleanName = username.trim();
    const tokenPayload = btoa(
      JSON.stringify({
        sub: cleanName,
        role: 'shopper',
        iat: Date.now()
      })
    );

    return {
      user: {
        name: cleanName,
        email: cleanName.includes('@')
          ? cleanName
          : `${cleanName.toLowerCase().replace(/\s+/g, '.')}@novacart.demo`,
        role: 'Premium Member'
      },
      token: `rtk.jwt.${tokenPayload}`,
      rememberMe
    };
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: savedAuth.user || null,
    token: savedAuth.token || null,
    rememberMe: savedAuth.rememberMe ?? true,
    status: 'idle',
    error: null
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.status = 'idle';
      state.error = null;
    },
    clearAuthError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.rememberMe = action.payload.rememberMe;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Authentication failed.';
      });
  }
});

export const { logout, clearAuthError } = authSlice.actions;

export const selectIsAuthenticated = (state) => Boolean(state.auth.token && state.auth.user);
export const selectCurrentUser = (state) => state.auth.user;
export const selectAuthStatus = (state) => state.auth.status;
export const selectAuthError = (state) => state.auth.error;

export default authSlice.reducer;
