import { createSlice } from '@reduxjs/toolkit';

const MAX_LOGS = 40;

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState: {
    logs: [],
    totalDispatched: 0
  },
  reducers: {
    recordAction: (state, action) => {
      state.totalDispatched += 1;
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

export const { recordAction, clearLogs } = analyticsSlice.actions;
export default analyticsSlice.reducer;
