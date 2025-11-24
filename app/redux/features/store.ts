'use client';

import { configureStore } from '@reduxjs/toolkit';
import productReducer from './productSlice';
import cartReducer from './cartSlice';
import categoryReducer from './categorySlice';

// cart from localStorage
const loadCartFromLocalStorage = (): any[] | undefined => {
  try {
    const serialized = typeof window !== 'undefined'
      ? localStorage.getItem('cart')
      : null;

    if (!serialized) return undefined;
    return JSON.parse(serialized);
  } catch (e) {
    console.error('Failed to load cart from localStorage', e);
    return undefined;
  }
};

const preloadedCart = loadCartFromLocalStorage();

export const store = configureStore({
  reducer: {
    products: productReducer,
    cart: cartReducer,
    category:categoryReducer,
  },
  preloadedState: {
    cart: {
      items: Array.isArray(preloadedCart) ? preloadedCart : [],
    },
  },
});

if (typeof window !== 'undefined') {
  store.subscribe(() => {
    try {
      const state = store.getState();
      const serialized = JSON.stringify(state.cart.items || []);
      localStorage.setItem('cart', serialized);
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  });
}

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
