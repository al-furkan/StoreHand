import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const authHeader = () => ({ Authorization: `Bearer ${localStorage.getItem('sh_token')}` })

export const fetchNotifications = createAsyncThunk('notifications/fetch', async (_, { rejectWithValue }) => {
  try {
    const res = await axios.get('/api/notifications', { headers: authHeader() })
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const markAllRead = createAsyncThunk('notifications/markAllRead', async (_, { rejectWithValue }) => {
  try {
    await axios.put('/api/notifications', { action: 'markAllRead' }, { headers: authHeader() })
    return true
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

const notificationSlice = createSlice({
  name: 'notifications',
  initialState: { notifications: [], unreadCount: 0, loading: false },
  reducers: {
    addNotification: (state, action) => {
      state.notifications.unshift(action.payload)
      state.unreadCount++
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.notifications = action.payload.notifications
        state.unreadCount = action.payload.unreadCount
      })
      .addCase(markAllRead.fulfilled, (state) => {
        state.notifications = state.notifications.map(n => ({ ...n, isRead: true }))
        state.unreadCount = 0
      })
  }
})

export const { addNotification } = notificationSlice.actions
export default notificationSlice.reducer