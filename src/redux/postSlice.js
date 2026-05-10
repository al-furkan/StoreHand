import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const authHeader = () => ({ Authorization: `Bearer ${localStorage.getItem('sh_token')}` })

export const fetchPosts = createAsyncThunk('posts/fetch', async (params = {}, { rejectWithValue }) => {
  try {
    const query = new URLSearchParams(params).toString()
    const res = await axios.get(`/api/posts?${query}`, { headers: authHeader() })
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const createPost = createAsyncThunk('posts/create', async (postData, { rejectWithValue }) => {
  try {
    const res = await axios.post('/api/posts', postData, { headers: authHeader() })
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const likePost = createAsyncThunk('posts/like', async (postId, { rejectWithValue }) => {
  try {
    const res = await axios.put(`/api/posts/${postId}`, { action: 'like' }, { headers: authHeader() })
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const addComment = createAsyncThunk('posts/comment', async ({ postId, text }, { rejectWithValue }) => {
  try {
    const res = await axios.put(`/api/posts/${postId}`, { action: 'comment', text }, { headers: authHeader() })
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const deletePost = createAsyncThunk('posts/delete', async (postId, { rejectWithValue }) => {
  try {
    await axios.delete(`/api/posts/${postId}`, { headers: authHeader() })
    return postId
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

const postSlice = createSlice({
  name: 'posts',
  initialState: { posts: [], loading: false, error: null, hasMore: true, page: 1 },
  reducers: {
    clearPosts: (state) => { state.posts = []; state.page = 1; state.hasMore = true },
    prependPost: (state, action) => { state.posts.unshift(action.payload) },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => { state.loading = true })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false
        if (action.payload.page === 1) state.posts = action.payload.posts
        else state.posts = [...state.posts, ...action.payload.posts]
        state.hasMore = action.payload.hasMore
        state.page = action.payload.page
      })
      .addCase(fetchPosts.rejected, (state, action) => { state.loading = false; state.error = action.payload })
      .addCase(createPost.fulfilled, (state, action) => { state.posts.unshift(action.payload.post) })
      .addCase(likePost.fulfilled, (state, action) => {
        const idx = state.posts.findIndex(p => p._id === action.payload.post._id)
        if (idx !== -1) state.posts[idx] = action.payload.post
      })
      .addCase(addComment.fulfilled, (state, action) => {
        const idx = state.posts.findIndex(p => p._id === action.payload.post._id)
        if (idx !== -1) state.posts[idx] = action.payload.post
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        state.posts = state.posts.filter(p => p._id !== action.payload)
      })
  }
})

export const { clearPosts, prependPost } = postSlice.actions
export default postSlice.reducer