import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const authHeader = () => ({ Authorization: `Bearer ${localStorage.getItem('sh_token')}` })

export const fetchConversations = createAsyncThunk('messages/fetchConversations', async (_, { rejectWithValue }) => {
  try {
    const res = await axios.get('/api/messages', { headers: authHeader() })
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const fetchMessages = createAsyncThunk('messages/fetchMessages', async (conversationId, { rejectWithValue }) => {
  try {
    const res = await axios.get(`/api/messages/${conversationId}`, { headers: authHeader() })
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const sendMessage = createAsyncThunk('messages/send', async ({ conversationId, text, media }, { rejectWithValue }) => {
  try {
    const res = await axios.post(`/api/messages/${conversationId}`, { text, media }, { headers: authHeader() })
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

const messageSlice = createSlice({
  name: 'messages',
  initialState: { conversations: [], activeMessages: [], activeConversation: null, loading: false, error: null },
  reducers: {
    setActiveConversation: (state, action) => { state.activeConversation = action.payload },
    appendMessage: (state, action) => { state.activeMessages.push(action.payload) },
    updateConversationLastMessage: (state, action) => {
      const idx = state.conversations.findIndex(c => c._id === action.payload.conversationId)
      if (idx !== -1) {
        state.conversations[idx].lastMessage = action.payload.message
        state.conversations[idx].lastMessageAt = action.payload.message.createdAt
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchConversations.fulfilled, (state, action) => { state.conversations = action.payload.conversations })
      .addCase(fetchMessages.pending, (state) => { state.loading = true })
      .addCase(fetchMessages.fulfilled, (state, action) => {
        state.loading = false
        state.activeMessages = action.payload.messages
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.activeMessages.push(action.payload.message)
      })
  }
})

export const { setActiveConversation, appendMessage, updateConversationLastMessage } = messageSlice.actions
export default messageSlice.reducer