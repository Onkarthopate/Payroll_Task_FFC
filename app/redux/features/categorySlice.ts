import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import api from '@/app/utils/axios';
import { Category, CategoryListResponse } from '../../Type/Type';

export interface CategoryState {
  list: Category[];
  loading: boolean;
  error: string | null;
}

const initialState: CategoryState = {
  list: [],
  loading: false,
  error: null,
};

export const fetchCategories = createAsyncThunk<
  Category[],   
  void,        
  { rejectValue: string }
>('category/fetchCategories', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/category'); // based on your screenshot
    const data: CategoryListResponse = res.data.data;
    return data.rows;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Failed to fetch categories');
  }
});

const categorySlice = createSlice({
  name: 'category',
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCategories.fulfilled, (state, action: PayloadAction<Category[]>) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || null;
      });
  },
});

export default categorySlice.reducer;
