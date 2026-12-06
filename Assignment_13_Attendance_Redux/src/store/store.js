import { configureStore } from '@reduxjs/toolkit';
import studentsReducer from '../features/students/studentsSlice';
import attendanceReducer from '../features/attendance/attendanceSlice';
import subjectsReducer from '../features/subjects/subjectsSlice';
import filtersReducer from '../features/filters/filtersSlice';
import analyticsReducer from '../features/analytics/analyticsSlice';
import { actionLoggerMiddleware } from './middleware/actionLoggerMiddleware';
import { saveToStorage } from '../utils/storage';

export function createAttendanceStore(preloadedState) {
  const store = configureStore({
    reducer: {
      students: studentsReducer,
      attendance: attendanceReducer,
      subjects: subjectsReducer,
      filters: filtersReducer,
      analytics: analyticsReducer
    },
    preloadedState,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({ serializableCheck: true }).concat(actionLoggerMiddleware)
  });

  if (typeof window !== 'undefined') {
    store.subscribe(() => {
      const state = store.getState();
      saveToStorage('rtk_att_students', state.students.items);
      saveToStorage('rtk_att_records', state.attendance.records);
      saveToStorage('rtk_att_subjects', state.subjects.items);
      saveToStorage('rtk_att_threshold', state.filters.thresholdPercent);
    });
  }

  return store;
}

export const store = createAttendanceStore();
