// redux/features/cartSlice.js
import { createSlice } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';

const initialState = {
  items: [], // array of cart items
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    initializeCart(state, action) {
      // action.payload 
      state.items = Array.isArray(action.payload) ? action.payload : [];
    },
    addToCart(state, action) {
      const product = action.payload;

      // normalize product shape we want to store in cart
      const payload = {
        ...product,
        quantity: product.quantity !== undefined ? Number(product.quantity) : 1,
        tags: Array.isArray(product.tags) ? product.tags : ['default'],
        images: product.images?.map((img) => img.imageDetails?.path) || (product.images || []),
      };

      const exists = state.items.some((i) => i.id === payload.id);
      if (exists) {
        toast.error('Product is already in cart — visit checkout to increase quantity');
        return;
      }

      state.items.push(payload);
      toast.success(`${payload.name} added to cart`);
    },

    removeFromCart(state, action) {
      const id = action.payload;
      state.items = state.items.filter((i) => i.id !== id);
      toast.success('Product removed from cart');
    },

    clearCart(state) {
      state.items = [];
      toast.success('Cart cleared');
    },

    increaseQty(state, action) {
      const id = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (item) {
        item.quantity = Number(item.quantity || 0) + 1;
      }
    },

    decreaseQty(state, action) {
      const id = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (item && Number(item.quantity) > 1) {
        item.quantity = Number(item.quantity) - 1;
      }
    },

    setQuantity(state, action) {
      const { id, quantity } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (item) {
        const q = Number(quantity);
        item.quantity = q > 0 ? q : item.quantity;
      }
    },
  },
});

export const {
  initializeCart,
  addToCart,
  removeFromCart,
  clearCart,
  increaseQty,
  decreaseQty,
  setQuantity,
} = cartSlice.actions;

export default cartSlice.reducer;

export const selectCartCount = (state) => state.cart.items.length;
