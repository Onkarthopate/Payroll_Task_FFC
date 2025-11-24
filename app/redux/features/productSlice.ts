import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import api from '@/app/utils/axios';
import { Product } from '@/app/Type/Type';

export interface ProductState {
  list: Product[];
  single: Product | null;
  loading: boolean;
  error: any;
}

const initialState: ProductState = {
  list: [],
  single: null,
  loading: false,
  error: null,
};

export const fetchProducts = createAsyncThunk<Product[], void, { rejectValue: any }>(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get('/product');
      return res?.data?.data?.rows || [];
    } catch (error: any) {
      return rejectWithValue(error.response?.data || 'Failed to fetch products');
    }
  }
);

export const fetchProductById = createAsyncThunk<Product, string, { rejectValue: any }>(
  'products/fetchProductById',
  async (id, { rejectWithValue }) => {
    try {
      const res = await api.get(`/product/${id}`);
      return res?.data?.data || null;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch product');
    }
  }
);

export const addProductToCart = createAsyncThunk<any, Product, { rejectValue: any }>(
  'products/addProductToCart',
  async (product, { rejectWithValue }) => {
    try {
      const res = await api.post('/product', product);
      return res?.data || null;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to add product');
    }
  }
);


const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      // Fetch all
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action: PayloadAction<Product[]>) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch by id
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true;
        state.single = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action: PayloadAction<Product>) => {
        state.loading = false;
        state.single = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add product to cart
      .addCase(addProductToCart.pending, (state) => {
        state.loading = true;
      })
      .addCase(addProductToCart.fulfilled, (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.single = action.payload;
      })
      .addCase(addProductToCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default productSlice.reducer;
