import { configureStore } from '@reduxjs/toolkit';
import ProductSlice from './Reducers/ProductSlice';

export const store = configureStore({
  reducer: {
    products:ProductSlice,
  },
})

