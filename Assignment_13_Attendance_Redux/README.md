# Assignment 13: Student Attendance Management System (Redux Toolkit)

**Live Deployment:** https://assignment-13-attendance-redux.vercel.app

A full-featured Student Attendance Management System built with **React 18**, **Vite**, **Redux Toolkit**, and **Recharts**.

## Redux Toolkit Concepts Implemented
- `configureStore()` centralized store with `students`, `attendance`, `subjects`, `filters`, and `analytics` slices
- `createSlice()` with reducers and actions for student CRUD, attendance marking/updating, duplicate prevention, and filters
- Derived state & memoized `createSelector()` selectors for attendance percentages, threshold alerts, subject/student/date summaries, and daily/monthly reports
- `createAsyncThunk()` + `extraReducers` for async roster sync and batch attendance saves (loading, succeeded, failed states)
- Custom action-logging middleware (`actionLoggerMiddleware`) with an in-app Middleware Monitor
- `localStorage` state persistence for students, attendance records, subjects, and threshold settings
- Automated Vitest test suite covering reducers, duplicate guards, percentage calculations, and async thunks

## Commands
```bash
npm install
npm test
npm run build
```
