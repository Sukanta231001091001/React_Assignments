import { createSlice } from '@reduxjs/toolkit';

const MAX_LOGS = 50;

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState: {
    logs: [],
    totalActions: 0
  },
  reducers: {
    logAction: (state, action) => {
      state.totalActions += 1;
      state.logs.unshift(action.payload);
      if (state.logs.length > MAX_LOGS) {
        state.logs.pop();
      }
    },
    clearLogs: (state) => {
      state.logs = [];
    }
  }
});

export const { logAction, clearLogs } = analyticsSlice.actions;
export default analyticsSlice.reducer;
