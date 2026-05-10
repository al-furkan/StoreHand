import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

export const loginUser = createAsyncThunk('auth/login', async (credentials, { rejectWithValue }) => {
  try {
    const res = await axios.post('/api/auth/login', credentials)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Login failed')
  }
})

export const registerUser = createAsyncThunk('auth/register', async (userData, { rejectWithValue }) => {
  try {
    const res = await axios.post('/api/auth/register', userData)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Registration failed')
  }
})

export const fetchMe = createAsyncThunk('auth/me', async (_, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem('sh_token')
    if (!token) return rejectWithValue('No token')
    const res = await axios.get('/api/auth/me', { headers: { Authorization: `Bearer ${token}` } })
    return res.data
  } catch {
    return rejectWithValue('Not authenticated')
  }
})

export const logoutUser = createAsyncThunk('auth/logout', async () => {
  localStorage.removeItem('sh_token')
  await axios.post('/api/auth/logout').catch(() => {})
})

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, token: null, loading: true, error: null },
  reducers: {
    setUser: (state, action) => { state.user = action.payload },
    clearError: (state) => { state.error = null },
    updateUserProfile: (state, action) => {
      if (state.user) state.user = { ...state.user, ...action.payload }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => { state.loading = true; state.error = null })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.user
        state.token = action.payload.token
        localStorage.setItem('sh_token', action.payload.token)
      })
      .addCase(loginUser.rejected, (state, action) => { state.loading = false; state.error = action.payload })
      .addCase(registerUser.pending, (state) => { state.loading = true; state.error = null })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.user
        state.token = action.payload.token
        localStorage.setItem('sh_token', action.payload.token)
      })
      .addCase(registerUser.rejected, (state, action) => { state.loading = false; state.error = action.payload })
      .addCase(fetchMe.pending, (state) => { state.loading = true })
      .addCase(fetchMe.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.user
        state.token = localStorage.getItem('sh_token')
      })
      .addCase(fetchMe.rejected, (state) => { state.loading = false; state.user = null; state.token = null })
      .addCase(logoutUser.fulfilled, (state) => { state.user = null; state.token = null; state.loading = false })
  }
})

export const { setUser, clearError, updateUserProfile } = authSlice.actions
export default authSlice.reducer