import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { INITIAL_ATTENDANCE_RECORDS } from '../../data/seedAttendanceData';
import { loadFromStorage } from '../../utils/storage';

const savedAttendance = loadFromStorage('rtk_att_records', null);

export const makeAttendanceKey = (studentId, subject, date) =>
  `${studentId}__${subject}__${date}`;

export const saveAttendanceBatch = createAsyncThunk(
  'attendance/saveAttendanceBatch',
  async ({ entries, simulateError = false }, { rejectWithValue }) => {
    await new Promise((resolve) => setTimeout(resolve, 400));

    if (simulateError) {
      return rejectWithValue('Server rejected attendance sync (HTTP 500 Simulated).');
    }
    if (!entries || entries.length === 0) {
      return rejectWithValue('No attendance entries selected to save.');
    }

    return {
      savedCount: entries.length,
      entries,
      savedAt: new Date().toISOString()
    };
  }
);

const attendanceSlice = createSlice({
  name: 'attendance',
  initialState: {
    records:
      Array.isArray(savedAttendance) && savedAttendance.length > 0
        ? savedAttendance
        : INITIAL_ATTENDANCE_RECORDS,
    syncStatus: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    syncError: null,
    lastSavedAt: null,
    duplicateWarning: null
  },
  reducers: {
    markAttendance: (state, action) => {
      const { studentId, subject, date, status, semester, section } = action.payload;
      const key = makeAttendanceKey(studentId, subject, date);
      const duplicate = state.records.find(
        (r) => r.studentId === studentId && r.subject === subject && r.date === date
      );

      if (duplicate) {
        state.duplicateWarning = `Duplicate blocked: Attendance already exists for ${studentId} in ${subject} on ${date}. Use Update to modify it.`;
        return;
      }

      state.duplicateWarning = null;
      state.records.unshift({
        id: key,
        studentId,
        subject,
        date,
        status,
        semester: String(semester),
        section
      });
    },
    updateAttendanceRecord: (state, action) => {
      const { studentId, subject, date, status } = action.payload;
      const existing = state.records.find(
        (r) => r.studentId === studentId && r.subject === subject && r.date === date
      );
      if (existing) {
        existing.status = status;
        state.duplicateWarning = null;
      }
    },
    upsertAttendanceRecord: (state, action) => {
      const { studentId, subject, date, status, semester, section } = action.payload;
      const key = makeAttendanceKey(studentId, subject, date);
      const existing = state.records.find(
        (r) => r.studentId === studentId && r.subject === subject && r.date === date
      );
      if (existing) {
        existing.status = status;
      } else {
        state.records.unshift({
          id: key,
          studentId,
          subject,
          date,
          status,
          semester: String(semester),
          section
        });
      }
      state.duplicateWarning = null;
    },
    deleteAttendanceRecord: (state, action) => {
      state.records = state.records.filter((r) => r.id !== action.payload);
    },
    clearDuplicateWarning: (state) => {
      state.duplicateWarning = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(saveAttendanceBatch.pending, (state) => {
        state.syncStatus = 'loading';
        state.syncError = null;
      })
      .addCase(saveAttendanceBatch.fulfilled, (state, action) => {
        state.syncStatus = 'succeeded';
        state.lastSavedAt = action.payload.savedAt;
        for (const entry of action.payload.entries) {
          const key = makeAttendanceKey(entry.studentId, entry.subject, entry.date);
          const existing = state.records.find(
            (r) =>
              r.studentId === entry.studentId &&
              r.subject === entry.subject &&
              r.date === entry.date
          );
          if (existing) {
            existing.status = entry.status;
          } else {
            state.records.unshift({
              id: key,
              ...entry,
              semester: String(entry.semester)
            });
          }
        }
      })
      .addCase(saveAttendanceBatch.rejected, (state, action) => {
        state.syncStatus = 'failed';
        state.syncError = action.payload || 'Failed to save attendance batch.';
      });
  }
});

export const {
  markAttendance,
  updateAttendanceRecord,
  upsertAttendanceRecord,
  deleteAttendanceRecord,
  clearDuplicateWarning
} = attendanceSlice.actions;

export const selectAllAttendanceRecords = (state) => state.attendance.records;
export const selectAttendanceSyncState = (state) => ({
  status: state.attendance.syncStatus,
  error: state.attendance.syncError,
  lastSavedAt: state.attendance.lastSavedAt,
  duplicateWarning: state.attendance.duplicateWarning
});

export default attendanceSlice.reducer;
