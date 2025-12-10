import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import apiService from '../../services/api';

// Initial state
const initialState = {
  payments: [],
  currentPayment: null,
  paymentHistory: [],
  loading: false,
  error: null,
  paymentMethods: [],
};

// Async thunks
export const processPayment = createAsyncThunk(
  'payments/processPayment',
  async (paymentData, { rejectWithValue }) => {
    try {
      const response = await apiService.processPayment(paymentData);
      return response;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to process payment');
    }
  }
);

export const fetchPaymentHistory = createAsyncThunk(
  'payments/fetchPaymentHistory',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiService.getPaymentHistory();
      return response;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch payment history');
    }
  }
);

export const fetchPaymentMethods = createAsyncThunk(
  'payments/fetchPaymentMethods',
  async (_, { rejectWithValue }) => {
    try {
      // This would typically come from an API endpoint
      // For now, we'll return a static list
      const response = {
        paymentMethods: [
          { id: 'bkash', name: 'bKash', enabled: true },
          { id: 'nagad', name: 'Nagad', enabled: true },
          { id: 'rocket', name: 'Rocket', enabled: true },
          { id: 'visa', name: 'Visa', enabled: true },
          { id: 'mastercard', name: 'MasterCard', enabled: true },
        ]
      };
      return response;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch payment methods');
    }
  }
);

// Payment slice
const paymentSlice = createSlice({
  name: 'payments',
  initialState,
  reducers: {
    setCurrentPayment: (state, action) => {
      state.currentPayment = action.payload;
    },
    clearCurrentPayment: (state) => {
      state.currentPayment = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Process payment
    builder
      .addCase(processPayment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(processPayment.fulfilled, (state, action) => {
        state.loading = false;
        state.payments.push(action.payload);
        state.currentPayment = action.payload;
      })
      .addCase(processPayment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Fetch payment history
    builder
      .addCase(fetchPaymentHistory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPaymentHistory.fulfilled, (state, action) => {
        state.loading = false;
        state.paymentHistory = action.payload.payments || action.payload;
      })
      .addCase(fetchPaymentHistory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Fetch payment methods
    builder
      .addCase(fetchPaymentMethods.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPaymentMethods.fulfilled, (state, action) => {
        state.loading = false;
        state.paymentMethods = action.payload.paymentMethods || action.payload;
      })
      .addCase(fetchPaymentMethods.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

// Export actions
export const { setCurrentPayment, clearCurrentPayment, clearError } = paymentSlice.actions;

// Export selectors
export const selectPayments = (state) => state.payments.payments;
export const selectCurrentPayment = (state) => state.payments.currentPayment;
export const selectPaymentHistory = (state) => state.payments.paymentHistory;
export const selectPaymentMethods = (state) => state.payments.paymentMethods;
export const selectPaymentLoading = (state) => state.payments.loading;
export const selectPaymentError = (state) => state.payments.error;

export default paymentSlice.reducer;