import { createSlice } from '@reduxjs/toolkit';
import { loadFromStorage } from '../../utils/storage';

const todayStr = new Date().toISOString().slice(0, 10);
const savedThreshold = loadFromStorage('rtk_att_threshold', 45);

const filtersSlice = createSlice({
  name: 'filters',
  initialState: {
    // Student directory search & filters
    searchQuery: '',
    department: 'ALL',
    semester: 'ALL',
    section: 'ALL',

    // Class attendance marking context
    sessionDate: todayStr,
    sessionSubject: 'CS601',
    sessionSemester: '6',
    sessionSection: 'A',

    // Reporting filters
    reportStudentId: 'ALL',
    reportSubject: 'ALL',
    reportSemester: 'ALL',
    startDate: '',
    endDate: '',
    reportMode: 'daily', // 'daily' | 'monthly'

    // Configurable attendance alert threshold (%)
    thresholdPercent: typeof savedThreshold === 'number' ? savedThreshold : 45
  },
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setDepartmentFilter: (state, action) => {
      state.department = action.payload;
    },
    setSemesterFilter: (state, action) => {
      state.semester = action.payload;
    },
    setSectionFilter: (state, action) => {
      state.section = action.payload;
    },
    resetStudentFilters: (state) => {
      state.searchQuery = '';
      state.department = 'ALL';
      state.semester = 'ALL';
      state.section = 'ALL';
    },
    setSessionDate: (state, action) => {
      state.sessionDate = action.payload;
    },
    setSessionSubject: (state, action) => {
      state.sessionSubject = action.payload;
    },
    setSessionSemester: (state, action) => {
      state.sessionSemester = action.payload;
    },
    setSessionSection: (state, action) => {
      state.sessionSection = action.payload;
    },
    setReportStudentId: (state, action) => {
      state.reportStudentId = action.payload;
    },
    setReportSubject: (state, action) => {
      state.reportSubject = action.payload;
    },
    setReportSemester: (state, action) => {
      state.reportSemester = action.payload;
    },
    setStartDate: (state, action) => {
      state.startDate = action.payload;
    },
    setEndDate: (state, action) => {
      state.endDate = action.payload;
    },
    setReportMode: (state, action) => {
      state.reportMode = action.payload;
    },
    resetReportFilters: (state) => {
      state.reportStudentId = 'ALL';
      state.reportSubject = 'ALL';
      state.reportSemester = 'ALL';
      state.startDate = '';
      state.endDate = '';
    },
    setThresholdPercent: (state, action) => {
      const value = Math.min(100, Math.max(0, Number(action.payload) || 0));
      state.thresholdPercent = value;
    }
  }
});

export const {
  setSearchQuery,
  setDepartmentFilter,
  setSemesterFilter,
  setSectionFilter,
  resetStudentFilters,
  setSessionDate,
  setSessionSubject,
  setSessionSemester,
  setSessionSection,
  setReportStudentId,
  setReportSubject,
  setReportSemester,
  setStartDate,
  setEndDate,
  setReportMode,
  resetReportFilters,
  setThresholdPercent
} = filtersSlice.actions;

export const selectFilters = (state) => state.filters;
export default filtersSlice.reducer;
