// src/redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import characterReducer from './characterSlice';

export const store = configureStore({
  reducer: {
    personajes: characterReducer,
  },
});