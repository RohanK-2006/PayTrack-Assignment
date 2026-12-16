import { configureStore } from '@reduxjs/toolkit';
import { paymentAPI } from './services/paymentAPI';

export const store = configureStore({
  reducer: {
    [paymentAPI.reducerPath]: paymentAPI.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(paymentAPI.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;