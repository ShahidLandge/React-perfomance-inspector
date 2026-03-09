/**
 * Redux store configuration.
 * Combines all feature slices for the application.
 */

import { configureStore } from '@reduxjs/toolkit';
import performanceReducer from '@/features/performance/store/performanceSlice';

export const store = configureStore({
  reducer: {
    performance: performanceReducer,
  },
  devTools: import.meta.env.DEV,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
