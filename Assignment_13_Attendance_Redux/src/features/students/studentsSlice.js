import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { INITIAL_STUDENTS } from '../../data/seedAttendanceData';
import { loadFromStorage } from '../../utils/storage';

const savedStudents = loadFromStorage('rtk_att_students', null);

export const syncStudentsFromApi = createAsyncThunk(
  'students/syncStudentsFromApi',
  async ({ simulateError = false } = {}, { getState, rejectWithValue }) => {
    await new Promise((resolve) => setTimeout(resolve, 450));
    if (simulateError) {
      return rejectWithValue('Failed to sync student roster from campus API (HTTP 503).');
    }
    const current = getState().students.items;
    return current.length > 0 ? current : INITIAL_STUDENTS;
  }
);

const studentsSlice = createSlice({
  name: 'students',
  initialState: {
    items: Array.isArray(savedStudents) && savedStudents.length > 0 ? savedStudents : INITIAL_STUDENTS,
    status: 'idle',
    error: null,
    formError: null
  },
  reducers: {
    addStudent: (state, action) => {
      const student = action.payload;
      const exists = state.items.some(
        (s) => s.id.trim().toLowerCase() === student.id.trim().toLowerCase()
      );
      if (exists) {
        state.formError = `Student ID "${student.id}" already exists.`;
        return;
      }
      state.formError = null;
      state.items.unshift({
        ...student,
        id: student.id.trim(),
        name: student.name.trim(),
        email: student.email.trim()
      });
    },
    updateStudent: (state, action) => {
      const updated = action.payload;
      const idx = state.items.findIndex((s) => s.id === updated.id);
      if (idx !== -1) {
        state.items[idx] = { ...state.items[idx], ...updated };
      }
      state.formError = null;
    },
    deleteStudent: (state, action) => {
      state.items = state.items.filter((s) => s.id !== action.payload);
    },
    clearStudentFormError: (state) => {
      state.formError = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(syncStudentsFromApi.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(syncStudentsFromApi.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(syncStudentsFromApi.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Student sync failed.';
      });
  }
});

export const { addStudent, updateStudent, deleteStudent, clearStudentFormError } =
  studentsSlice.actions;

export const selectAllStudents = (state) => state.students.items;
export const selectStudentsStatus = (state) => state.students.status;
export const selectStudentsError = (state) => state.students.error;
export const selectStudentFormError = (state) => state.students.formError;

export default studentsSlice.reducer;
