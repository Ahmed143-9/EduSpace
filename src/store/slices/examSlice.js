import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import apiService from '../../services/api';

// Initial state
const initialState = {
  exams: [],
  currentExam: null,
  examResults: [],
  loading: false,
  error: null,
  pagination: {
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 10,
  },
};

// Async thunks
export const fetchExams = createAsyncThunk(
  'exams/fetchExams',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await apiService.getExams(params);
      return response;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch exams');
    }
  }
);

export const fetchExamById = createAsyncThunk(
  'exams/fetchExamById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await apiService.getExamById(id);
      return response;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch exam');
    }
  }
);

export const submitExamAnswers = createAsyncThunk(
  'exams/submitExamAnswers',
  async ({ examId, answers }, { rejectWithValue }) => {
    try {
      const response = await apiService.submitExamAnswers(examId, answers);
      return response;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to submit exam answers');
    }
  }
);

// Exam slice
const examSlice = createSlice({
  name: 'exams',
  initialState,
  reducers: {
    setCurrentExam: (state, action) => {
      state.currentExam = action.payload;
    },
    clearCurrentExam: (state) => {
      state.currentExam = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch exams
    builder
      .addCase(fetchExams.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchExams.fulfilled, (state, action) => {
        state.loading = false;
        state.exams = action.payload.exams || action.payload;
        if (action.payload.pagination) {
          state.pagination = action.payload.pagination;
        }
      })
      .addCase(fetchExams.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Fetch exam by ID
    builder
      .addCase(fetchExamById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchExamById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentExam = action.payload;
      })
      .addCase(fetchExamById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Submit exam answers
    builder
      .addCase(submitExamAnswers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(submitExamAnswers.fulfilled, (state, action) => {
        state.loading = false;
        state.examResults.push(action.payload);
      })
      .addCase(submitExamAnswers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

// Export actions
export const { setCurrentExam, clearCurrentExam, clearError } = examSlice.actions;

// Export selectors
export const selectExams = (state) => state.exams.exams;
export const selectCurrentExam = (state) => state.exams.currentExam;
export const selectExamResults = (state) => state.exams.examResults;
export const selectExamsLoading = (state) => state.exams.loading;
export const selectExamsError = (state) => state.exams.error;
export const selectExamsPagination = (state) => state.exams.pagination;

export default examSlice.reducer;