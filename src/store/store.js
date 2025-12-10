import { configureStore } from '@reduxjs/toolkit';
import authSlice from './slices/authSlice';
import courseSlice from './slices/courseSlice';
import paymentSlice from './slices/paymentSlice';
import examSlice from './slices/examSlice';

// Configure the Redux store
const store = configureStore({
  reducer: {
    auth: authSlice,
    courses: courseSlice,
    payments: paymentSlice,
    exams: examSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types
        ignoredActions: ['persist/PERSIST'],
        // Ignore these field paths in all actions
        ignoredActionPaths: ['meta.arg', 'payload.timestamp'],
        // Ignore these paths in the state
        ignoredPaths: ['items.dates'],
      },
    }),
  devTools: process.env.NODE_ENV !== 'production',
});

export default store;

// Export types for use in components
// These are JSDoc comments instead of TypeScript types since this is a JS file
/**
 * @typedef {ReturnType<typeof store.getState>} RootState
 * @typedef {typeof store.dispatch} AppDispatch
 */