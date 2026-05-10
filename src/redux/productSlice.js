import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const authHeader = () => ({ Authorization: `Bearer ${localStorage.getItem('sh_token')}` })

export const fetchProducts = createAsyncThunk('products/fetch', async (params = {}, { rejectWithValue }) => {
  try {
    const query = new URLSearchParams(params).toString()
    const res = await axios.get(`/api/products?${query}`)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const createProduct = createAsyncThunk('products/create', async (data, { rejectWithValue }) => {
  try {
    const res = await axios.post('/api/products', data, { headers: authHeader() })
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const toggleWishlist = createAsyncThunk('products/wishlist', async (productId, { rejectWithValue }) => {
  try {
    const res = await axios.put(`/api/products/${productId}`, { action: 'wishlist' }, { headers: authHeader() })
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

const productSlice = createSlice({
  name: 'products',
  initialState: { products: [], selectedProduct: null, loading: false, error: null, hasMore: true },
  reducers: {
    clearProducts: (state) => { state.products = [] },
    setSelectedProduct: (state, action) => { state.selectedProduct = action.payload },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => { state.loading = true })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false
        state.products = action.payload.products
        state.hasMore = action.payload.hasMore
      })
      .addCase(fetchProducts.rejected, (state, action) => { state.loading = false; state.error = action.payload })
      .addCase(createProduct.fulfilled, (state, action) => { state.products.unshift(action.payload.product) })
      .addCase(toggleWishlist.fulfilled, (state, action) => {
        const idx = state.products.findIndex(p => p._id === action.payload.product._id)
        if (idx !== -1) state.products[idx] = action.payload.product
      })
  }
})

export const { clearProducts, setSelectedProduct } = productSlice.actions
export default productSlice.reducer